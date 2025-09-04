import type { FadeMode, ImageProcessingOptions, FadeAlgorithmResult } from '../types'

export class ImageProcessor {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D

  constructor() {
    this.canvas = document.createElement('canvas')
    const context = this.canvas.getContext('2d')
    if (!context) {
      throw new Error('Canvas 2D context not supported')
    }
    this.ctx = context
    this.ctx.imageSmoothingEnabled = true
    this.ctx.imageSmoothingQuality = 'high'
  }

  async processImage(
    image: HTMLImageElement,
    options: ImageProcessingOptions
  ): Promise<FadeAlgorithmResult> {
    const startTime = performance.now()
    
    try {
      this.setupCanvas(image)
      this.drawOriginalImage(image)
      
      const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height)
      
      // Apply the fade effect based on the selected mode
      this.applyFadeEffect(imageData, options)
      
      this.ctx.putImageData(imageData, 0, 0)
      
      const processedImageData = this.exportCanvas(options.outputFormat, options.quality)
      const processingTime = performance.now() - startTime
      
      return {
        success: true,
        processedImageData,
        processingTime
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown processing error'
      }
    }
  }

  private setupCanvas(image: HTMLImageElement): void {
    this.canvas.width = image.width
    this.canvas.height = image.height
  }

  private drawOriginalImage(image: HTMLImageElement): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height)
    this.ctx.drawImage(image, 0, 0)
  }

  private applyFadeEffect(imageData: ImageData, options: ImageProcessingOptions): void {
    const { data, width, height } = imageData
    const { fadeMode, fadeAmount } = options
    
    const fadePercentage = fadeAmount / 100

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const pixelIndex = (y * width + x) * 4
        const distance = this.calculateDistance(x, y, width, height, fadeMode)
        
        if (distance < fadePercentage) {
          const fadeIntensity = 1 - (distance / fadePercentage)
          data[pixelIndex + 3] *= (1 - fadeIntensity) // Modify alpha channel
        }
      }
    }
  }

  private calculateDistance(
    x: number, 
    y: number, 
    width: number, 
    height: number, 
    mode: FadeMode
  ): number {
    switch (mode) {
      case 'edge':
        return this.calculateEdgeDistance(x, y, width, height)
      case 'circular':
        return this.calculateCircularDistance(x, y, width, height)
      case 'elliptical':
        return this.calculateEllipticalDistance(x, y, width, height)
      default:
        return 0
    }
  }

  private calculateEdgeDistance(x: number, y: number, width: number, height: number): number {
    const distanceFromLeft = x / width
    const distanceFromRight = (width - x) / width
    const distanceFromTop = y / height
    const distanceFromBottom = (height - y) / height
    
    return Math.min(distanceFromLeft, distanceFromRight, distanceFromTop, distanceFromBottom)
  }

  private calculateCircularDistance(x: number, y: number, width: number, height: number): number {
    const centerX = width / 2
    const centerY = height / 2
    const radius = Math.min(width, height) / 2
    
    const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2)
    return distance / radius
  }

  private calculateEllipticalDistance(x: number, y: number, width: number, height: number): number {
    const centerX = width / 2
    const centerY = height / 2
    const radiusX = width / 2
    const radiusY = height / 2
    
    const normalizedX = (x - centerX) / radiusX
    const normalizedY = (y - centerY) / radiusY
    
    return Math.sqrt(normalizedX ** 2 + normalizedY ** 2)
  }

  private exportCanvas(format: string, quality: number): string {
    const mimeType = `image/${format}`
    return this.canvas.toDataURL(mimeType, quality / 100)
  }

  getCanvas(): HTMLCanvasElement {
    return this.canvas
  }

  destroy(): void {
    this.canvas.width = 0
    this.canvas.height = 0
  }
}

// Utility functions for image processing
export const createImageFromFile = (file: File): Promise<HTMLImageElement> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Failed to load image'))
    }
    
    img.src = url
  })
}

export const resizeImageForPreview = (
  image: HTMLImageElement, 
  maxSize: number = 800
): HTMLCanvasElement => {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')!
  
  const { width, height } = image
  const aspectRatio = width / height
  
  let newWidth = width
  let newHeight = height
  
  if (width > maxSize || height > maxSize) {
    if (aspectRatio > 1) {
      newWidth = maxSize
      newHeight = maxSize / aspectRatio
    } else {
      newHeight = maxSize
      newWidth = maxSize * aspectRatio
    }
  }
  
  canvas.width = newWidth
  canvas.height = newHeight
  
  ctx.imageSmoothingEnabled = true
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, newWidth, newHeight)
  
  return canvas
}