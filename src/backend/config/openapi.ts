import type { OpenAPIV3_1 } from 'openapi-types'

const document: OpenAPIV3_1.Document = {
  openapi: '3.1.2',
  info: {
    title: 'Caderneta Digital do Coordenador de Turno',
    version: '0.1.0',
  },
  servers: [{ url: '/api/v1' }],
  paths: {},
}

export default document
