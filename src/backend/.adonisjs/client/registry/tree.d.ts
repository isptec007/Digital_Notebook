/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  docs: {
    openapi: typeof routes['docs.openapi']
    ui: typeof routes['docs.ui']
  }
}
