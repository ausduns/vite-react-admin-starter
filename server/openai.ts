import OpenAI from 'openai'

if (!process.env.OPENAI_API_KEY) {
  throw new Error('OPENAI_API_KEY is not set in environment variables')
}

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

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

export async function generateAppSpec(input: AppGeneratorInput): Promise<AppSpec> {
  const prompt = `You are an expert application architect. Generate a comprehensive JSON specification for a ${input.monetization} app called "${input.projectName}".

Purpose: ${input.purpose}
Target Users: ${input.targetUser}
Required Features: ${input.requiredFeatures}

Generate a complete application specification in JSON format with the following structure:
{
  "entities": [{"name": "EntityName", "fields": [{"name": "fieldName", "type": "string|number|boolean|date", "required": true}]}],
  "pages": [{"name": "PageName", "path": "/path", "components": ["Component1", "Component2"]}],
  "components": [{"name": "ComponentName", "type": "form|list|card|chart", "props": {}}],
  "dataModels": [{"name": "ModelName", "schema": {}}],
  "apiRoutes": [{"path": "/api/route", "method": "GET|POST|PUT|DELETE", "description": "Route description"}],
  "auth": {"strategy": "jwt|oauth|session", "providers": ["email", "google"]}
}

Return ONLY valid JSON, no markdown, no code blocks, just the JSON object.`

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content:
          'You are an expert application architect. Generate detailed, production-ready JSON specifications for applications. Always return valid JSON only, no markdown formatting.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' },
  })

  const content = completion.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  try {
    const spec = JSON.parse(content) as AppSpec
    return spec
  } catch (error) {
    throw new Error(`Failed to parse OpenAI response: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}
