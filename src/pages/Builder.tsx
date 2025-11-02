function Builder() {
  return (
    <div className="h-full">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">AI No-code Builder</h1>
        <p className="text-muted-foreground mt-2">Build your application with AI-powered components</p>
      </div>
      <div className="h-[calc(100vh-12rem)] rounded-lg border-2 border-dashed border-muted-foreground/25 bg-muted/10 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg font-medium text-muted-foreground">Canvas Area</p>
          <p className="text-sm text-muted-foreground mt-2">Drag and drop components here</p>
        </div>
      </div>
    </div>
  )
}

export default Builder
