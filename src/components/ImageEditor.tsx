import React, { useCallback, useState } from 'react'
import { Download, RotateCcw, Settings, Zap, Circle, Square } from 'lucide-react'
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
        return <Square className="h-4 w-4" />
      case 'circular':
        return <Circle className="h-4 w-4" />
      case 'elliptical':
        return <Zap className="h-4 w-4" />
    }
  }

  const getFadeModeDescription = (mode: FadeMode) => {
    switch (mode) {
      case 'edge':
        return 'Fade from all edges inward'
      case 'circular':
        return 'Radial fade in a perfect circle'
      case 'elliptical':
        return 'Elliptical fade matching image aspect ratio'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Edge Fade Tool
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transform your images with professional fade effects. 
            Choose from edge, circular, or elliptical fade modes with real-time preview.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Upload */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-primary" />
                  Upload Image
                </CardTitle>
                <CardDescription>
                  Start by uploading an image to apply fade effects
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!image ? (
                  <ImageUploader
                    onImageUpload={handleImageUpload}
                    isProcessing={processingState.isProcessing}
                  />
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{image.file.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {image.width} × {image.height} • {formatFileSize(image.size)}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleReset}
                        className="flex items-center gap-2"
                      >
                        <RotateCcw className="h-4 w-4" />
                        Clear
                      </Button>
                    </div>
                    
                    {/* Original Image Preview */}
                    <div className="rounded-lg overflow-hidden bg-muted">
                      <img
                        src={image.url}
                        alt="Original"
                        className="w-full h-auto max-h-64 object-contain"
                      />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Controls */}
            {image && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-primary" />
                    Fade Settings
                  </CardTitle>
                  <CardDescription>
                    Adjust the fade effect type and intensity
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Fade Mode */}
                  <div className="space-y-3">
                    <label className="text-sm font-medium">Fade Mode</label>
                    <ToggleGroup
                      type="single"
                      value={fadeSettings.mode}
                      onValueChange={handleFadeModeChange}
                      className="grid grid-cols-3 gap-1"
                    >
                      {(['edge', 'circular', 'elliptical'] as FadeMode[]).map((mode) => (
                        <ToggleGroupItem
                          key={mode}
                          value={mode}
                          className="flex flex-col items-center gap-2 py-3 data-[state=on]:bg-primary data-[state=on]:text-white"
                        >
                          {getFadeModeIcon(mode)}
                          <span className="text-xs capitalize">{mode}</span>
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                    <p className="text-xs text-muted-foreground">
                      {getFadeModeDescription(fadeSettings.mode)}
                    </p>
                  </div>

                  {/* Fade Amount */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium">Fade Amount</label>
                      <span className="text-sm text-muted-foreground">
                        {fadeSettings.amount}%
                      </span>
                    </div>
                    <Slider
                      value={[fadeSettings.amount]}
                      onValueChange={handleFadeAmountChange}
                      min={0}
                      max={50}
                      step={1}
                      className="w-full"
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Right Column - Preview */}
          <div className="space-y-6">
            {image && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="h-5 w-5 text-primary" />
                    Preview
                  </CardTitle>
                  <CardDescription>
                    Real-time preview of your fade effect
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative">
                    <div className="rounded-lg overflow-hidden bg-checkerboard border">
                      {processedImageUrl ? (
                        <img
                          src={processedImageUrl}
                          alt="Preview with fade effect"
                          className="w-full h-auto"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-64 bg-muted">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            Processing...
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Processing Status */}
                    {processingState.stage && (
                      <div className="mt-2 text-xs text-muted-foreground text-center">
                        {processingState.stage}
                      </div>
                    )}

                    {/* Download Button */}
                    <div className="mt-4">
                      <Button
                        variant="primary"
                        size="lg"
                        onClick={handleDownload}
                        disabled={!processedImageUrl || isExporting}
                        className="w-full animate-glow"
                      >
                        {isExporting ? (
                          <>
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                            Exporting...
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4 mr-2" />
                            Download Image
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {!image && (
              <Card className="h-96 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Zap className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Upload an image to see the preview</p>
                  <p className="text-sm">Your fade effect will appear here in real-time</p>
                </div>
              </Card>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Built with React, TypeScript, and Canvas API • 
            <span className="text-primary font-medium"> Professional Image Processing</span>
          </p>
        </div>
      </div>
    </div>
  )
}