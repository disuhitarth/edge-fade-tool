import React, { useCallback, useState } from 'react'
import { 
  Download, 
  RotateCcw, 
  Settings, 
  Zap, 
  Circle, 
  Square, 
  Sparkles, 
  ImageIcon,
  Palette,
  MousePointer2
} from 'lucide-react'
import { toast } from 'sonner'

import { useImageProcessor } from '../hooks/useImageProcessor'
import { downloadBlob, formatFileSize } from '../lib/utils'
import type { FadeMode } from '../types'

import { ImageUploader } from './ImageUploader'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card'
import { Button } from './ui/button'
import { Slider } from './ui/slider'
import { ToggleGroup, ToggleGroupItem } from './ui/toggle-group'

export const ImageEditor: React.FC = () => {
  const {
    image,
    processedImageUrl,
    fadeSettings,
    processingState,
    loadImage,
    updateFadeSettings,
    exportImage,
    resetImage
  } = useImageProcessor()

  const [isExporting, setIsExporting] = useState(false)

  const handleImageUpload = useCallback(async (file: File) => {
    try {
      await loadImage(file)
    } catch (error) {
      toast.error('Failed to load image', {
        description: 'Please try again with a different image file'
      })
    }
  }, [loadImage])

  const handleFadeAmountChange = useCallback((value: number[]) => {
    updateFadeSettings({ amount: value[0] })
  }, [updateFadeSettings])

  const handleFadeModeChange = useCallback((mode: string) => {
    updateFadeSettings({ mode: mode as FadeMode })
  }, [updateFadeSettings])

  const handleDownload = useCallback(async () => {
    if (!image) return

    setIsExporting(true)
    
    try {
      const dataUrl = await exportImage('png', 90)
      if (!dataUrl) {
        throw new Error('Failed to export image')
      }

      // Convert data URL to blob
      const response = await fetch(dataUrl)
      const blob = await response.blob()
      
      const filename = `${image.file.name.split('.')[0]}_fade_${fadeSettings.mode}_${fadeSettings.amount}.png`
      downloadBlob(blob, filename)
      
      toast.success('Image downloaded successfully', {
        description: `Saved as ${filename}`
      })
    } catch (error) {
      toast.error('Download failed', {
        description: 'Please try again'
      })
    } finally {
      setIsExporting(false)
    }
  }, [image, exportImage, fadeSettings])

  const handleReset = useCallback(() => {
    resetImage()
    toast.success('Image cleared', {
      description: 'Ready for a new image'
    })
  }, [resetImage])

  const getFadeModeIcon = (mode: FadeMode) => {
    switch (mode) {
      case 'edge':
        return <Square className="h-5 w-5" />
      case 'circular':
        return <Circle className="h-5 w-5" />
      case 'elliptical':
        return <Zap className="h-5 w-5" />
    }
  }

  const getFadeModeDescription = (mode: FadeMode) => {
    switch (mode) {
      case 'edge':
        return 'Fade from all edges inward with perfect symmetry'
      case 'circular':
        return 'Perfect circular fade from center outward'
      case 'elliptical':
        return 'Elliptical fade matching your image proportions'
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background with animated gradients */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-surface to-background" />
      <div className="fixed inset-0 bg-gradient-mesh opacity-60" />
      
      {/* Main content */}
      <div className="relative z-10">
        {/* Hero Header */}
        <header className="container-fluid py-8 sm:py-12 lg:py-16">
          <div className="max-w-4xl mx-auto text-center animate-slide-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-morphism mb-6">
              <Sparkles className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-sm font-medium">Professional Image Editor</span>
            </div>
            
            <h1 className="text-5xl font-bold text-gradient mb-4 sm:mb-6">
              Edge Fade Tool
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Create stunning fade effects with precision. Choose from three professional modes 
              and watch your images transform in real-time.
            </p>
          </div>
        </header>

        {/* Main App */}
        <main className="container-fluid pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto">
            
            {/* Mobile-first layout */}
            <div className="space-y-6 lg:space-y-0 lg:grid lg:grid-cols-12 lg:gap-8 xl:gap-12">
              
              {/* Upload Section - Full width on mobile, left column on desktop */}
              <div className="lg:col-span-5 space-y-6">
                <Card className="glass-morphism shadow-float animate-slide-in-left border-0">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-xl">
                      <div className="p-2 rounded-lg bg-gradient-primary">
                        <ImageIcon className="h-5 w-5 text-white" />
                      </div>
                      Upload Image
                    </CardTitle>
                    <CardDescription className="text-base">
                      Drag & drop or click to select your image
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent>
                    {!image ? (
                      <div className="animate-scale-in">
                        <ImageUploader
                          onImageUpload={handleImageUpload}
                          isProcessing={processingState.isProcessing}
                        />
                      </div>
                    ) : (
                      <div className="space-y-4 animate-scale-in">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="min-w-0">
                            <p className="font-semibold text-base truncate">
                              {image.file.name}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {image.width} × {image.height} • {formatFileSize(image.size)}
                            </p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleReset}
                            className="flex items-center gap-2 self-start sm:self-auto shadow-hover"
                          >
                            <RotateCcw className="h-4 w-4" />
                            <span className="hidden sm:inline">Clear</span>
                          </Button>
                        </div>
                        
                        {/* Original Image Preview */}
                        <div className="relative rounded-2xl overflow-hidden bg-gradient-surface p-4">
                          <div className="rounded-xl overflow-hidden bg-checkerboard bg-checkerboard shadow-md">
                            <img
                              src={image.url}
                              alt="Original image"
                              className="w-full h-auto max-h-48 sm:max-h-64 object-contain"
                            />
                          </div>
                          <div className="absolute top-6 left-6">
                            <div className="px-2 py-1 rounded-md glass-morphism text-xs font-medium">
                              Original
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Controls - Only show when image is loaded */}
                {image && (
                  <Card className="glass-morphism shadow-float animate-slide-in-left border-0" style={{animationDelay: '0.2s'}}>
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <div className="p-2 rounded-lg bg-gradient-primary">
                          <Palette className="h-5 w-5 text-white" />
                        </div>
                        Fade Settings
                      </CardTitle>
                      <CardDescription className="text-base">
                        Customize your fade effect
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-8">
                      {/* Fade Mode Selection */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-base font-medium">Effect Mode</label>
                          <div className="px-3 py-1 rounded-full glass-morphism text-xs font-medium">
                            {fadeSettings.mode.charAt(0).toUpperCase() + fadeSettings.mode.slice(1)}
                          </div>
                        </div>
                        
                        <ToggleGroup
                          type="single"
                          value={fadeSettings.mode}
                          onValueChange={handleFadeModeChange}
                          className="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-surface/50 p-2 rounded-2xl"
                        >
                          {(['edge', 'circular', 'elliptical'] as FadeMode[]).map((mode) => (
                            <ToggleGroupItem
                              key={mode}
                              value={mode}
                              className="flex flex-col items-center gap-3 py-4 px-4 rounded-xl transition-all duration-300 hover:scale-105 data-[state=on]:bg-gradient-primary data-[state=on]:text-white data-[state=on]:shadow-glow"
                            >
                              <div className="p-2 rounded-lg bg-surface/50 data-[state=on]:bg-white/20">
                                {getFadeModeIcon(mode)}
                              </div>
                              <div className="text-center">
                                <div className="text-sm font-medium capitalize">{mode}</div>
                                <div className="text-xs opacity-75 hidden sm:block">
                                  {mode === 'edge' ? 'Inward' : mode === 'circular' ? 'Radial' : 'Ellipse'}
                                </div>
                              </div>
                            </ToggleGroupItem>
                          ))}
                        </ToggleGroup>
                        
                        <div className="p-3 rounded-xl bg-gradient-glow/20 border border-primary/20">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            <MousePointer2 className="h-4 w-4 inline mr-1" />
                            {getFadeModeDescription(fadeSettings.mode)}
                          </p>
                        </div>
                      </div>

                      {/* Fade Amount Slider */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <label className="text-base font-medium">Intensity</label>
                          <div className="flex items-center gap-2">
                            <div className="w-12 h-6 bg-gradient-primary rounded-full relative overflow-hidden">
                              <div 
                                className="h-full bg-white/20 transition-all duration-300"
                                style={{ width: `${(fadeSettings.amount / 50) * 100}%` }}
                              />
                            </div>
                            <span className="text-sm font-mono font-bold min-w-[3ch]">
                              {fadeSettings.amount}%
                            </span>
                          </div>
                        </div>
                        
                        <div className="px-2">
                          <Slider
                            value={[fadeSettings.amount]}
                            onValueChange={handleFadeAmountChange}
                            min={0}
                            max={50}
                            step={1}
                            className="w-full"
                          />
                        </div>
                        
                        <div className="flex justify-between text-xs text-subtle">
                          <span>Subtle</span>
                          <span>Intense</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* Preview Section - Full width on mobile, right column on desktop */}
              <div className="lg:col-span-7">
                {image ? (
                  <Card className="glass-morphism shadow-float animate-slide-in-up border-0 sticky top-6">
                    <CardHeader className="pb-4">
                      <CardTitle className="flex items-center gap-3 text-xl">
                        <div className="p-2 rounded-lg bg-gradient-primary">
                          <Zap className="h-5 w-5 text-white" />
                        </div>
                        Live Preview
                        {processingState.isProcessing && (
                          <div className="flex items-center gap-2 ml-auto">
                            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                            <span className="text-sm text-muted-foreground">Processing</span>
                          </div>
                        )}
                      </CardTitle>
                      <CardDescription className="text-base">
                        Real-time preview of your fade effect
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-6">
                        {/* Preview Container */}
                        <div className="relative">
                          <div className="rounded-2xl overflow-hidden bg-checkerboard bg-checkerboard shadow-xl">
                            {processedImageUrl ? (
                              <img
                                src={processedImageUrl}
                                alt="Preview with fade effect"
                                className="w-full h-auto"
                              />
                            ) : (
                              <div className="flex flex-col items-center justify-center h-64 sm:h-80 lg:h-96 bg-gradient-surface">
                                <div className="animate-pulse-glow p-4 rounded-2xl bg-gradient-primary/20 mb-4">
                                  <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                </div>
                                <p className="text-base font-medium">Processing your image</p>
                                <p className="text-sm text-muted-foreground">This may take a moment</p>
                              </div>
                            )}
                          </div>

                          {/* Processing Status */}
                          {processingState.stage && (
                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="glass-morphism px-4 py-2 rounded-lg text-center">
                                <p className="text-sm font-medium">{processingState.stage}</p>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Download Button */}
                        <Button
                          variant="primary"
                          size="lg"
                          onClick={handleDownload}
                          disabled={!processedImageUrl || isExporting}
                          className="w-full h-14 text-lg font-semibold animate-pulse-glow shadow-glow-hover"
                        >
                          {isExporting ? (
                            <div className="flex items-center gap-3">
                              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                              Exporting Image...
                            </div>
                          ) : (
                            <div className="flex items-center gap-3">
                              <Download className="h-5 w-5" />
                              Download Your Creation
                            </div>
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  /* Empty State */
                  <Card className="glass-morphism shadow-float border-0 animate-slide-in-up">
                    <CardContent className="flex flex-col items-center justify-center h-96 sm:h-[500px] lg:h-[600px] text-center">
                      <div className="animate-float mb-8">
                        <div className="p-6 rounded-3xl bg-gradient-glow/20 border border-primary/20">
                          <Sparkles className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold mb-3">
                        Ready to Create Magic?
                      </h3>
                      <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                        Upload an image to see it transform with stunning fade effects. 
                        Your masterpiece awaits.
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Enhanced Footer */}
        <footer className="container-fluid py-8 border-t border-border/50">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="flex items-center justify-center gap-2 text-base">
              <span className="text-muted-foreground">Crafted with</span>
              <div className="flex items-center gap-1">
                <span className="text-gradient font-semibold">React</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-gradient font-semibold">TypeScript</span>
                <span className="text-muted-foreground">•</span>
                <span className="text-gradient font-semibold">Canvas API</span>
              </div>
            </div>
            <p className="text-sm text-subtle">
              Professional image processing, powered by modern web technologies
            </p>
          </div>
        </footer>
      </div>
    </div>
  )
}