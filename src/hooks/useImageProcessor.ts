import { useState, useRef, useCallback, useEffect } from 'react'
import { ImageProcessor, createImageFromFile } from '../lib/imageProcessing'
import type { 
  ImageData, 
  FadeSettings, 
  ProcessingState,
  ImageProcessingOptions 
} from '../types'
import { debounce } from '../lib/utils'

export const useImageProcessor = () => {
  const [image, setImage] = useState<ImageData | null>(null)
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null)
  const [fadeSettings, setFadeSettings] = useState<FadeSettings>({
    mode: 'edge',
    amount: 20
  })
  const [processingState, setProcessingState] = useState<ProcessingState>({
    isProcessing: false,
    progress: 0,
    stage: ''
  })

  const processorRef = useRef<ImageProcessor | null>(null)
  const originalImageRef = useRef<HTMLImageElement | null>(null)
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null)

  // Initialize processor
  useEffect(() => {
    try {
      processorRef.current = new ImageProcessor()
    } catch (error) {
      console.error('Failed to initialize image processor:', error)
    }

    return () => {
      if (processorRef.current) {
        processorRef.current.destroy()
      }
      if (processedImageUrl) {
        URL.revokeObjectURL(processedImageUrl)
      }
    }
  }, [])

  // Debounced processing function
  const debouncedProcess = useCallback(
    debounce(async (settings: FadeSettings) => {
      if (!originalImageRef.current || !processorRef.current) return

      setProcessingState({
        isProcessing: true,
        progress: 0,
        stage: 'Processing image...'
      })

      try {
        const options: ImageProcessingOptions = {
          fadeMode: settings.mode,
          fadeAmount: settings.amount,
          quality: 90,
          outputFormat: 'png'
        }

        const result = await processorRef.current.processImage(
          originalImageRef.current,
          options
        )

        if (result.success && result.processedImageData) {
          // Clean up previous URL
          if (processedImageUrl) {
            URL.revokeObjectURL(processedImageUrl)
          }
          
          setProcessedImageUrl(result.processedImageData)
          
          setProcessingState({
            isProcessing: false,
            progress: 100,
            stage: `Completed in ${result.processingTime?.toFixed(0)}ms`
          })
        } else {
          throw new Error(result.error || 'Processing failed')
        }
      } catch (error) {
        console.error('Image processing failed:', error)
        setProcessingState({
          isProcessing: false,
          progress: 0,
          stage: 'Processing failed'
        })
      }
    }, 300),
    [processedImageUrl]
  )

  // Process image when settings change
  useEffect(() => {
    if (image && originalImageRef.current) {
      debouncedProcess(fadeSettings)
    }
  }, [fadeSettings, image, debouncedProcess])

  const loadImage = useCallback(async (file: File): Promise<void> => {
    try {
      setProcessingState({
        isProcessing: true,
        progress: 0,
        stage: 'Loading image...'
      })

      // Create image element
      const img = await createImageFromFile(file)
      originalImageRef.current = img

      // Create image data
      const imageData: ImageData = {
        file,
        url: URL.createObjectURL(file),
        width: img.width,
        height: img.height,
        size: file.size
      }

      setImage(imageData)
      
      setProcessingState({
        isProcessing: false,
        progress: 100,
        stage: 'Image loaded'
      })

    } catch (error) {
      console.error('Failed to load image:', error)
      setProcessingState({
        isProcessing: false,
        progress: 0,
        stage: 'Failed to load image'
      })
      throw error
    }
  }, [])

  const updateFadeSettings = useCallback((updates: Partial<FadeSettings>) => {
    setFadeSettings(prev => ({ ...prev, ...updates }))
  }, [])

  const exportImage = useCallback(async (
    format: 'png' | 'jpeg' | 'webp' = 'png',
    quality: number = 90
  ): Promise<string | null> => {
    if (!originalImageRef.current || !processorRef.current) {
      return null
    }

    try {
      const options: ImageProcessingOptions = {
        fadeMode: fadeSettings.mode,
        fadeAmount: fadeSettings.amount,
        quality,
        outputFormat: format
      }

      const result = await processorRef.current.processImage(
        originalImageRef.current,
        options
      )

      return result.success ? result.processedImageData || null : null
    } catch (error) {
      console.error('Export failed:', error)
      return null
    }
  }, [fadeSettings])

  const resetImage = useCallback(() => {
    if (image?.url) {
      URL.revokeObjectURL(image.url)
    }
    if (processedImageUrl) {
      URL.revokeObjectURL(processedImageUrl)
    }
    
    setImage(null)
    setProcessedImageUrl(null)
    originalImageRef.current = null
    
    setFadeSettings({
      mode: 'edge',
      amount: 20
    })
    
    setProcessingState({
      isProcessing: false,
      progress: 0,
      stage: ''
    })
  }, [image?.url, processedImageUrl])

  const getPreviewCanvas = useCallback((): HTMLCanvasElement | null => {
    return processorRef.current?.getCanvas() || null
  }, [])

  return {
    // State
    image,
    processedImageUrl,
    fadeSettings,
    processingState,
    
    // Actions
    loadImage,
    updateFadeSettings,
    exportImage,
    resetImage,
    getPreviewCanvas,
    
    // Refs for advanced usage
    originalImageRef,
    previewCanvasRef
  }
}