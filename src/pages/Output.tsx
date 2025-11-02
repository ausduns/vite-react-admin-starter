import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertCircle, ArrowLeft } from 'lucide-react'
import type { AppSpec } from '@/lib/openai-types'

// Lazy load syntax highlighter to avoid SSR issues
let SyntaxHighlighter: any = null
let vscDarkPlus: any = null

async function loadSyntaxHighlighter() {
  if (!SyntaxHighlighter) {
    const module = await import('react-syntax-highlighter')
    const styleModule = await import('react-syntax-highlighter/dist/esm/styles/prism')
    SyntaxHighlighter = module.Prism
    vscDarkPlus = styleModule.vscDarkPlus
  }
  return { SyntaxHighlighter, vscDarkPlus }
}

function Output() {
  const navigate = useNavigate()
  const [spec, setSpec] = useState<AppSpec | null>(null)
  const [isHighlighterLoaded, setIsHighlighterLoaded] = useState(false)

  useEffect(() => {
    const storedSpec = localStorage.getItem('appSpec')
    if (storedSpec) {
      try {
        setSpec(JSON.parse(storedSpec))
      } catch (error) {
        console.error('Failed to parse stored spec:', error)
      }
    }
    loadSyntaxHighlighter().then(() => setIsHighlighterLoaded(true))
  }, [])

  if (!spec) {
    return (
      <div className="max-w-4xl">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No app specification found. Please generate one first.
          </AlertDescription>
        </Alert>
        <Button onClick={() => navigate('/app-generator')} className="mt-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Go to App Generator
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">App Specification</h1>
          <p className="text-muted-foreground">Generated application specification</p>
        </div>
        <Button variant="outline" onClick={() => navigate('/app-generator')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Generate New
        </Button>
      </div>

      <div className="rounded-lg border bg-card">
        {isHighlighterLoaded && SyntaxHighlighter && vscDarkPlus ? (
          <SyntaxHighlighter
            language="json"
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              borderRadius: '0.5rem',
              padding: '1.5rem',
              fontSize: '0.875rem',
            }}
          >
            {JSON.stringify(spec, null, 2)}
          </SyntaxHighlighter>
        ) : (
          <pre className="overflow-auto p-6 text-sm">
            <code className="text-foreground">{JSON.stringify(spec, null, 2)}</code>
          </pre>
        )}
      </div>
    </div>
  )
}

export default Output
