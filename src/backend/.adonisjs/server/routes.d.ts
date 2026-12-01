import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'docs.openapi': { paramsTuple?: []; params?: {} }
    'docs.ui': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'docs.openapi': { paramsTuple?: []; params?: {} }
    'docs.ui': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'docs.openapi': { paramsTuple?: []; params?: {} }
    'docs.ui': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}