import React, { useCallback, useState, useRef } from 'react'
import { Upload, Image as ImageIcon, AlertCircle } from 'lucide-react'
import { cn, formatFileSize, validateImageFile } from '../lib/utils'
import { Button } from './ui/button'
import { Card } from './ui/card'
import type { DropzoneState } from '../types'
import { toast } from 'sonner'

interface ImageUploaderProps {
  onImageUpload: (file: File) => void
  isProcessing?: boolean
  className?: string
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageUpload,
  isProcessing = false,
  className
}) => {
  const [dragState, setDragState] = useState<DropzoneState>('idle')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragState('dragOver')
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragState('idle')
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragState('idle')

    const files = Array.from(e.dataTransfer.files)
    const imageFile = files.find(file => validateImageFile(file))

    if (!imageFile) {
      setDragState('error')
      toast.error('Invalid file type', {
        description: 'Please upload a valid image file (JPEG, PNG, GIF, WebP)'
      })
      setTimeout(() => setDragState('idle'), 2000)
      return
    }

    handleFileSelect(imageFile)
  }, [])

  const handleFileSelect = useCallback((file: File) => {
    if (!validateImageFile(file)) {
      toast.error('Invalid file type', {
        description: 'Please upload a valid image file (JPEG, PNG, GIF, WebP)'
      })
      return
    }

    const maxSize = 50 * 1024 * 1024 // 50MB
    if (file.size > maxSize) {
      toast.error('File too large', {
        description: `File size should be less than ${formatFileSize(maxSize)}`
      })
      return
    }

    setDragState('processing')
    onImageUpload(file)

    toast.success('Image uploaded successfully', {
      description: `${file.name} (${formatFileSize(file.size)})`
    })
  }, [onImageUpload])

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files[0]) {
      handleFileSelect(files[0])
    }
  }, [handleFileSelect])

  const handleClick = useCallback(() => {
    if (!isProcessing && fileInputRef.current) {
      fileInputRef.current.click()
    }
  }, [isProcessing])

  const getStateStyles = () => {
    switch (dragState) {
      case 'dragOver':
        return 'border-primary bg-primary/5 scale-102'
      case 'processing':
        return 'border-primary bg-primary/10'
      case 'error':
        return 'border-red-500 bg-red-500/5'
      default:
        return 'border-dashed border-border hover:border-primary/50 hover:bg-primary/5'
    }
  }

  const getIconComponent = () => {
    switch (dragState) {
      case 'processing':
        return <ImageIcon className="h-12 w-12 text-primary animate-pulse" />
      case 'error':
        return <AlertCircle className="h-12 w-12 text-red-500" />
      default:
        return <Upload className="h-12 w-12 text-muted-foreground animate-float" />
    }
  }

  const getTitle = () => {
    switch (dragState) {
      case 'dragOver':
        return 'Drop your image here'
      case 'processing':
        return 'Processing image...'
      case 'error':
        return 'Invalid file type'
      default:
        return 'Upload your image'
    }
  }

  const getDescription = () => {
    switch (dragState) {
      case 'dragOver':
        return 'Release to upload'
      case 'processing':
        return 'Please wait while we process your image'
      case 'error':
        return 'Please try again with a valid image file'
      default:
        return 'Drag and drop an image here, or click to browse'
    }
  }

  return (
    <Card className={cn('relative overflow-hidden', className)}>
      <div
        className={cn(
          'flex flex-col items-center justify-center p-12 text-center cursor-pointer transition-all duration-300',
          getStateStyles(),
          isProcessing && 'pointer-events-none opacity-75'
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="Upload image"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleClick()
          }
        }}
      >
        <div className="mb-4">
          {getIconComponent()}
        </div>
        
        <h3 className="text-xl font-semibold mb-2">
          {getTitle()}
        </h3>
        
        <p className="text-muted-foreground mb-6 max-w-sm">
          {getDescription()}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="primary"
            size="lg"
            disabled={isProcessing}
            className="min-w-[120px]"
          >
            {isProcessing ? 'Processing...' : 'Choose File'}
          </Button>
          
          <div className="text-xs text-muted-foreground">
            Supports: JPEG, PNG, GIF, WebP<br />
            Max size: 50MB
          </div>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
        aria-label="File input"
      />
      
      {/* Loading overlay */}
      {isProcessing && (
        <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center">
          <div className="flex items-center gap-2 text-primary">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-sm font-medium">Processing...</span>
          </div>
        </div>
      )}
    </Card>
  )
}