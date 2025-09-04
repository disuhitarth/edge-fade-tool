export type FadeMode = 'edge' | 'circular' | 'elliptical'

export interface ImageData {
  file: File
  url: string
  width: number
  height: number
  size: number
}

export interface FadeSettings {
  mode: FadeMode
  amount: number
}

export interface ProcessingState {
  isProcessing: boolean
  progress: number
  stage: string
}

export interface FadePreset {
  id: string
  name: string
  mode: FadeMode
  amount: number
  description?: string
}

export interface CanvasPoint {
  x: number
  y: number
}

export interface ImageProcessingOptions {
  fadeMode: FadeMode
  fadeAmount: number
  quality: number
  outputFormat: 'png' | 'jpeg' | 'webp'
}

export interface FadeAlgorithmResult {
  success: boolean
  processedImageData?: string
  error?: string
  processingTime?: number
}

export type DropzoneState = 'idle' | 'dragOver' | 'processing' | 'error'

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  title: string
  description?: string
  duration?: number
}