// Shared types for client-side usage
export interface AppGeneratorInput {
  projectName: string
  purpose: string
  targetUser: string
  requiredFeatures: string
  monetization: 'subscription' | 'one-time' | 'ads' | 'freemium'
}

export interface AppSpec {
  entities: Array<{
    name: string
    fields: Array<{
      name: string
      type: string
      required: boolean
    }>
  }>
  pages: Array<{
    name: string
    path: string
    components: string[]
  }>
  components: Array<{
    name: string
    type: string
    props: Record<string, unknown>
  }>
  dataModels: Array<{
    name: string
    schema: Record<string, unknown>
  }>
  apiRoutes: Array<{
    path: string
    method: string
    description: string
  }>
  auth: {
    strategy: string
    providers: string[]
  }
}
