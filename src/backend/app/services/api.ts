import { Exception } from '@adonisjs/core/exceptions'
import type { HttpContext } from '@adonisjs/core/http'

type FieldRule =
  | 'string'
  | 'optionalString'
  | 'nullableString'
  | 'optionalNullableString'
  | 'email'
  | 'optionalEmail'
  | 'nullableEmail'
  | 'optionalNullableEmail'
  | 'integer'
  | 'date'
  | 'time'
  | 'userType'
  | 'optionalUserType'
  | 'userStatus'
  | 'optionalUserStatus'

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }
  const [year, month, day] = value.split('-').map(Number)
  const parsed = new Date(Date.UTC(year, month - 1, day))
  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  )
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function isValidValue(value: unknown, rule: FieldRule) {
  if (
    rule === 'optionalString' ||
    rule === 'optionalEmail' ||
    rule === 'optionalNullableString' ||
    rule === 'optionalNullableEmail'
  ) {
    if (value === undefined) {
      return true
    }
    if (value === null) {
      return rule === 'optionalNullableString' || rule === 'optionalNullableEmail'
    }
    return (
      typeof value === 'string' &&
      value.trim().length > 0 &&
      (!rule.endsWith('Email') || isValidEmail(value))
    )
  }
  if ((rule === 'nullableString' || rule === 'nullableEmail') && value === null) {
    return true
  }
  if (rule === 'string' || rule === 'nullableString') {
    return typeof value === 'string' && value.trim().length > 0
  }
  if (rule === 'email' || rule === 'nullableEmail') {
    return typeof value === 'string' && isValidEmail(value)
  }
  if (rule === 'integer') {
    return Number.isSafeInteger(value) && Number(value) > 0
  }
  if (rule === 'date') {
    return typeof value === 'string' && isValidDate(value)
  }
  if (rule === 'time') {
    return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(value)
  }
  if (rule === 'userType' || rule === 'optionalUserType') {
    if (rule === 'optionalUserType' && value === undefined) {
      return true
    }
    return value === 'ADMIN' || value === 'USER'
  }
  if (rule === 'optionalUserStatus' && value === undefined) {
    return true
  }
  return value === 'ACTIVE' || value === 'INACTIVE' || value === 'SUSPENDED'
}

export function validateBody<T extends object>(
  request: HttpContext['request'],
  rules: Record<string, FieldRule>
): T {
  const body: unknown = request.body()
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    throw new Exception('O corpo do pedido deve ser um objecto JSON.', { status: 422 })
  }

  const result: Record<string, unknown> = {}
  for (const [field, rule] of Object.entries(rules)) {
    const value = (body as Record<string, unknown>)[field]
    if (!isValidValue(value, rule)) {
      throw new Exception(`Campo inválido ou em falta: ${field}.`, { status: 422 })
    }
    if (value !== undefined) {
      result[field] = value
    }
  }
  return result as T
}

export function routeId(value: unknown) {
  const id = Number(value)
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new Exception('Identificador inválido.', { status: 422 })
  }
  return id
}

export function toApiRecord(model: {
  serialize(): Record<string, unknown>
}): Record<string, unknown> {
  const serialized = model.serialize()
  return Object.fromEntries(
    Object.entries(serialized).map(([key, value]) => [
      key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`),
      value,
    ])
  )
}

export function requireAdmin(userType: string) {
  if (userType !== 'ADMIN') {
    throw new Exception('Apenas administradores podem executar esta operação.', { status: 403 })
  }
}

export function toApiUser(user: {
  id: number
  fullName: string | null
  username: string | null
  email: string
  userType: string
  status: string
}) {
  return {
    id_usuario: user.id,
    nome: user.fullName,
    username: user.username,
    email: user.email,
    tipo: user.userType,
    estado: user.status,
  }
}
