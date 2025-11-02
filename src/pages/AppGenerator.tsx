import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Loader2, AlertCircle } from 'lucide-react'
import type { AppGeneratorInput, AppSpec } from '@/lib/openai-types'

function AppGenerator() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AppGeneratorInput & { monetization: string }>()

  const monetizationValue = watch('monetization')

  const onSubmit = async (data: AppGeneratorInput & { monetization: string }) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('http://localhost:3001/api/generate-app-spec', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...data,
          monetization: data.monetization as AppGeneratorInput['monetization'],
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate app specification')
      }

      const spec: AppSpec = await response.json()
      localStorage.setItem('appSpec', JSON.stringify(spec))
      navigate('/output')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">App Generator</h1>
        <p className="text-muted-foreground">
          Describe your app and we'll generate a comprehensive specification
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="projectName">Project Name</Label>
          <Input
            id="projectName"
            placeholder="My Awesome App"
            {...register('projectName', { required: 'Project name is required' })}
          />
          {errors.projectName && (
            <p className="text-sm text-destructive">{errors.projectName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="purpose">Purpose</Label>
          <Textarea
            id="purpose"
            placeholder="Describe what your app does and its main purpose..."
            rows={4}
            {...register('purpose', { required: 'Purpose is required' })}
          />
          {errors.purpose && (
            <p className="text-sm text-destructive">{errors.purpose.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="targetUser">Target User</Label>
          <Input
            id="targetUser"
            placeholder="e.g., Small business owners, Students, Freelancers"
            {...register('targetUser', { required: 'Target user is required' })}
          />
          {errors.targetUser && (
            <p className="text-sm text-destructive">{errors.targetUser.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="requiredFeatures">Required Features</Label>
          <Textarea
            id="requiredFeatures"
            placeholder="List the key features your app needs (e.g., User authentication, Payment processing, Dashboard analytics)"
            rows={4}
            {...register('requiredFeatures', { required: 'Required features is required' })}
          />
          {errors.requiredFeatures && (
            <p className="text-sm text-destructive">{errors.requiredFeatures.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="monetization">Monetization Strategy</Label>
          <Select
            value={monetizationValue || ''}
            onValueChange={(value) => setValue('monetization', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select monetization strategy" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="subscription">Subscription</SelectItem>
              <SelectItem value="one-time">One-time Payment</SelectItem>
              <SelectItem value="ads">Ads</SelectItem>
              <SelectItem value="freemium">Freemium</SelectItem>
            </SelectContent>
          </Select>
          {errors.monetization && (
            <p className="text-sm text-destructive">{errors.monetization.message}</p>
          )}
        </div>

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate App Specification'
          )}
        </Button>
      </form>
    </div>
  )
}

export default AppGenerator
