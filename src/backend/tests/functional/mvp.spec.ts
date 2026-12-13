import { Secret } from '@adonisjs/core/helpers'
import { test } from '@japa/runner'
import testUtils from '@adonisjs/core/services/test_utils'
import db from '@adonisjs/lucid/services/db'
import Aluno from '#models/aluno'
import Turma from '#models/turma'
import User from '#models/user'
import MvpSeeder from '#database/seeders/mvp_seeder'
import env from '#start/env'

const password = 'palavra-passe-de-teste'

/** Cria uma conta fictícia com o perfil utilizado no cenário. */
async function criarUtilizador(tipo: 'ADMIN' | 'COORDENADOR') {
  return User.create({
    fullName: tipo,
    email: `mvp-${tipo.toLowerCase()}@example.test`,
    password,
    userType: tipo,
    status: 'ACTIVE',
  })
}

/** Emite um token para testar os módulos protegidos. */
async function criarToken(user: User) {
  const token = await User.accessTokens.create(user)
  return token.value!.release()
}

/** Lê o corpo serializado da API, cujo formato difere dos tipos internos dos modelos. */
function dadosDaResposta<T = { id: number }>(response: { body(): unknown }): T {
  return response.body() as T
}

test.group('Fluxo do MVP em PostgreSQL', (group) => {
  group.each.setup(() => testUtils.db().wrapInGlobalTransaction())

  test('regista apenas coordenadores com convite e aceita a nova conta no login', async ({
    client,
    assert,
  }) => {
    const original = env.get('COORDINATOR_SIGNUP_CODE')
    const originalEnv = process.env.COORDINATOR_SIGNUP_CODE
    const convite = 'lukaya-japa-convite-ficticio-2026'
    const ficha = {
      nome: 'Coordenadora Convidada',
      email: 'CONVIDADA@example.test',
      password: 'palavra-passe-convidada',
      codigo_convite: convite,
      user_type: 'ADMIN',
    }
    try {
      env.set('COORDINATOR_SIGNUP_CODE', undefined)
      delete process.env.COORDINATOR_SIGNUP_CODE
      const indisponivel = await client.post('/api/v1/auth/signup').json(ficha)
      indisponivel.assertStatus(403)

      env.set('COORDINATOR_SIGNUP_CODE', new Secret(convite))
      const recusado = await client
        .post('/api/v1/auth/signup')
        .json({ ...ficha, codigo_convite: 'outro' })
      recusado.assertStatus(403)
      assert.isNull(await User.findBy('email', ficha.email.toLowerCase()))

      const registo = await client.post('/api/v1/auth/signup').json(ficha)
      registo.assertStatus(201)
      registo.assertBodyContains({
        user: { email: ficha.email.toLowerCase(), tipo: 'COORDENADOR' },
      })
      assert.notProperty(registo.body(), 'token')
      assert.notProperty(registo.body().user, 'password')

      const duplicado = await client
        .post('/api/v1/auth/signup')
        .json({ ...ficha, email: ficha.email.toLowerCase() })
      duplicado.assertStatus(409)

      const login = await client.post('/api/v1/auth/login').json({
        email: ficha.email.toLowerCase(),
        password: ficha.password,
      })
      login.assertStatus(200)
      const turmas = await client.get('/api/v1/turmas').bearerToken(login.body().token)
      turmas.assertStatus(200)
    } finally {
      env.set('COORDINATOR_SIGNUP_CODE', original)
      if (originalEnv === undefined) delete process.env.COORDINATOR_SIGNUP_CODE
      else process.env.COORDINATOR_SIGNUP_CODE = originalEnv
    }
  })

  test('autentica as contas de demonstração após executar o seeder novamente', async ({
    client,
  }) => {
    const seeder = new MvpSeeder(db.connection())
    await seeder.run()
    await seeder.run()
    const login = await client.post('/api/v1/auth/login').json({
      email: 'antonio.joaquim@example.test',
      password: 'demo-notebook-2026',
    })
    login.assertStatus(200)
    login.assertBodyContains({ user: { tipo: 'COORDENADOR' } })
  })

  test('autentica as contas provisionadas e revoga o token ao terminar a sessão', async ({
    client,
  }) => {
    const admin = await criarUtilizador('ADMIN')
    const rejeitado = await client
      .post('/api/v1/auth/login')
      .json({ email: admin.email, password: 'errada' })
    rejeitado.assertStatus(400)
    const login = await client.post('/api/v1/auth/login').json({ email: admin.email, password })
    login.assertStatus(200)
    const { token } = login.body()

    const perfil = await client.get('/api/v1/auth/me').bearerToken(token)
    perfil.assertStatus(200)
    perfil.assertBodyContains({ id_usuario: admin.id, tipo: 'ADMIN' })

    const protegido = await client.get('/api/v1/alunos').bearerToken(token)
    protegido.assertStatus(403)

    const logout = await client.post('/api/v1/auth/logout').bearerToken(token)
    logout.assertStatus(200)
    const revogado = await client.get('/api/v1/auth/me').bearerToken(token)
    revogado.assertStatus(401)
  })

  test('devolve a ficha por ID e filtra pelo número de processo exacto', async ({
    client,
    assert,
  }) => {
    const token = await criarToken(await criarUtilizador('COORDENADOR'))
    const turma = await Turma.create({ codigo: '10A-2026', nome: '10A', anoLectivo: '2026' })
    const aluno = await Aluno.create({
      nome: 'Aluno A',
      numeroProcesso: 'P-001',
      turmaId: turma.id,
    })
    await Aluno.create({ nome: 'Aluno B', numeroProcesso: 'P-0010', turmaId: turma.id })

    const ficha = await client.get(`/api/v1/alunos/${aluno.id}`).bearerToken(token)
    ficha.assertStatus(200)
    ficha.assertBodyContains({
      id: aluno.id,
      nome: aluno.nome,
      numero_processo: aluno.numeroProcesso,
      turma_id: turma.id,
      turma: { id: turma.id, codigo: turma.codigo },
    })

    const inexistente = await client.get('/api/v1/alunos/2147483647').bearerToken(token)
    inexistente.assertStatus(404)

    const pesquisa = await client
      .get('/api/v1/alunos')
      .bearerToken(token)
      .qs({ numero_processo: aluno.numeroProcesso })
    pesquisa.assertStatus(200)
    const { data } = dadosDaResposta<{ data: { id: number }[] }>(pesquisa)
    assert.deepEqual(
      data.map((registo) => registo.id),
      [aluno.id]
    )
  })

  test('preserva a autoria e a turma histórica, com medidas individuais', async ({
    client,
    assert,
  }) => {
    const coordenador = await criarUtilizador('COORDENADOR')
    const admin = await criarUtilizador('ADMIN')
    const token = await criarToken(coordenador)
    const grupoA = { codigo: '10A-2026', nome: '10A', ano_lectivo: '2026' }
    const grupoB = { codigo: '10B-2026', nome: '10B', ano_lectivo: '2026' }

    const turmaA = await client.post('/api/v1/turmas').bearerToken(token).json(grupoA)
    const turmaB = await client.post('/api/v1/turmas').bearerToken(token).json(grupoB)
    turmaA.assertStatus(201)
    turmaB.assertStatus(201)

    const fichaA = {
      nome: 'Aluno A',
      numero_processo: 'P-001',
      turma_id: dadosDaResposta(turmaA).id,
    }
    const fichaB = {
      nome: 'Aluno B',
      numero_processo: 'P-002',
      turma_id: dadosDaResposta(turmaB).id,
    }
    const alunoA = await client.post('/api/v1/alunos').bearerToken(token).json(fichaA)
    const alunoB = await client.post('/api/v1/alunos').bearerToken(token).json(fichaB)
    alunoA.assertStatus(201)
    alunoB.assertStatus(201)
    const alunoId = dadosDaResposta(alunoA).id
    const outroAlunoId = dadosDaResposta(alunoB).id

    const ocorrencia = {
      titulo: 'Incidente no intervalo',
      ocorrida_em: '2026-12-07T00:30:00+01:00',
      descricao: 'Ocorrência fictícia para teste.',
      local: 'Pátio',
      criada_por_id: admin.id,
      alunos: [{ aluno_id: alunoId }, { aluno_id: outroAlunoId }],
    }
    const duplicado = await client
      .post('/api/v1/ocorrencias')
      .bearerToken(token)
      .json({
        ...ocorrencia,
        alunos: [{ aluno_id: alunoId }, { aluno_id: alunoId }],
      })
    duplicado.assertStatus(422)
    const registada = await client.post('/api/v1/ocorrencias').bearerToken(token).json(ocorrencia)
    registada.assertStatus(201)
    registada.assertBodyContains({ criada_por_id: coordenador.id })
    const ocorrenciaUrl = `/api/v1/ocorrencias/${dadosDaResposta(registada).id}`

    const transferencia = await client
      .put(`/api/v1/alunos/${alunoId}`)
      .bearerToken(token)
      .json({
        ...fichaA,
        turma_id: dadosDaResposta(turmaB).id,
      })
    transferencia.assertStatus(200)
    const turmaActual = await client
      .get(`/api/v1/turmas/${dadosDaResposta(turmaB).id}`)
      .bearerToken(token)
    turmaActual.assertStatus(200)
    assert.deepEqual(
      turmaActual.body().alunos.map((aluno: { id: number }) => aluno.id),
      [alunoId, outroAlunoId]
    )
    const pesquisa = await client
      .get('/api/v1/alunos')
      .bearerToken(token)
      .qs({
        pesquisa: 'P-001',
        turma_id: dadosDaResposta(turmaB).id,
      })
    pesquisa.assertStatus(200)
    assert.lengthOf(dadosDaResposta<{ data: unknown[] }>(pesquisa).data, 1)

    const edicao = await client.put(ocorrenciaUrl).bearerToken(token).json(ocorrencia)
    edicao.assertStatus(200)
    edicao.assertBodyContains({ criada_por_id: coordenador.id })
    const filtro = await client
      .get('/api/v1/ocorrencias')
      .bearerToken(token)
      .qs({
        pesquisa: 'intervalo',
        data: '2026-12-07',
        turma_id: dadosDaResposta(turmaA).id,
      })
    filtro.assertStatus(200)
    assert.lengthOf(dadosDaResposta<{ data: unknown[] }>(filtro).data, 1)

    const outroAluno = await client
      .post('/api/v1/alunos')
      .bearerToken(token)
      .json({
        ...fichaB,
        nome: 'Aluno sem envolvimento',
        numero_processo: 'P-003',
      })
    outroAluno.assertStatus(201)
    const medidasUrl = `${ocorrenciaUrl}/medidas`
    const decisao = { descricao: 'Advertência fictícia', data_decisao: '2026-12-08' }
    const invalida = await client
      .post(medidasUrl)
      .bearerToken(token)
      .json({
        ...decisao,
        aluno_id: dadosDaResposta(outroAluno).id,
      })
    invalida.assertStatus(422)
    const medida = await client
      .post(medidasUrl)
      .bearerToken(token)
      .json({ ...decisao, aluno_id: alunoId })
    medida.assertStatus(201)
    const outra = await client
      .post(medidasUrl)
      .bearerToken(token)
      .json({
        ...decisao,
        aluno_id: outroAlunoId,
        descricao: 'Outra medida',
      })
    outra.assertStatus(201)

    const actualizada = await client
      .put(`${medidasUrl}/${dadosDaResposta(medida).id}`)
      .bearerToken(token)
      .json({
        ...decisao,
        descricao: 'Advertência revista',
      })
    actualizada.assertStatus(200)

    const detalhe = await client.get(ocorrenciaUrl).bearerToken(token)
    detalhe.assertStatus(200)
    detalhe.assertBodyContains({ autor: { nome: coordenador.fullName } })
    assert.lengthOf(dadosDaResposta<{ envolvidos: unknown[] }>(detalhe).envolvidos, 2)
    const resumo = await client.get('/api/v1/visao-geral').bearerToken(token)
    resumo.assertStatus(200)
    const { ocorrencias_recentes: ocorrenciasRecentes } = resumo.body()
    const recente = ocorrenciasRecentes.find(
      (item: { id: number }) => item.id === dadosDaResposta(registada).id
    )
    assert.include(recente, { total_envolvidos: 2, tem_medidas: true })
    const historico = await client.get(`/api/v1/alunos/${alunoId}/historico`).bearerToken(token)
    historico.assertStatus(200)
    const { aluno, envolvimentos } = historico.body()
    assert.equal(aluno.turma_id, dadosDaResposta(turmaB).id)
    assert.equal(envolvimentos[0].turma_id_na_ocorrencia, dadosDaResposta(turmaA).id)
    assert.deepEqual(
      envolvimentos[0].medidas.map((item: { descricao: string }) => item.descricao),
      ['Advertência revista']
    )

    const retirarAluno = await client
      .put(ocorrenciaUrl)
      .bearerToken(token)
      .json({
        ...ocorrencia,
        titulo: 'Alteração que deve ser revertida',
        alunos: [{ aluno_id: outroAlunoId }],
      })
    retirarAluno.assertStatus(409)
    const preservado = await client.get(ocorrenciaUrl).bearerToken(token)
    preservado.assertStatus(200)
    preservado.assertBodyContains({ titulo: ocorrencia.titulo })
    assert.lengthOf(dadosDaResposta<{ envolvidos: unknown[] }>(preservado).envolvidos, 2)
  })

  test('rejeita códigos de turma duplicados na base de dados', async ({ client }) => {
    const token = await criarToken(await criarUtilizador('COORDENADOR'))
    const turma = { codigo: '10A-2026', nome: '10A', ano_lectivo: '2026' }
    const primeiro = await client.post('/api/v1/turmas').bearerToken(token).json(turma)
    primeiro.assertStatus(201)
    const duplicado = await client.post('/api/v1/turmas').bearerToken(token).json(turma)
    duplicado.assertStatus(409)
  })
})
