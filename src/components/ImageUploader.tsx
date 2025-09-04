import React, { useCallback, useState, useRef } from 'react'
import { Upload, Image as ImageIcon, AlertCircle, Sparkles, FileImage, CloudUpload } from 'lucide-react'
import { cn, formatFileSize, validateImageFile } from '../lib/utils'
import { Button } from './ui/button'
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
    // Only set to idle if leaving the dropzone entirely
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX
    const y = e.clientY
    
    if (x < rect.left || x >= rect.right || y < rect.top || y >= rect.bottom) {
      setDragState('idle')
    }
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
        return 'border-primary/60 bg-gradient-glow/30 shadow-glow scale-102 backdrop-blur-md'
      case 'processing':
        return 'border-primary/40 bg-gradient-glow/20 shadow-glow/50'
      case 'error':
        return 'border-red-400 bg-red-500/10 shadow-red-500/20'
      default:
        return 'border-border/50 hover:border-primary/40 hover:bg-gradient-glow/10 hover:shadow-glow/30'
    }
  }

  const getIconComponent = () => {
    switch (dragState) {
      case 'dragOver':
        return (
          <div className="relative">
            <CloudUpload className="h-16 w-16 sm:h-20 sm:w-20 text-primary animate-pulse" />
            <div className="absolute inset-0 animate-ping">
              <CloudUpload className="h-16 w-16 sm:h-20 sm:w-20 text-primary/30" />
            </div>
          </div>
        )
      case 'processing':
        return (
          <div className="relative">
            <ImageIcon className="h-16 w-16 sm:h-20 sm:w-20 text-primary" />
            <div className="absolute -top-2 -right-2">
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          </div>
        )
      case 'error':
        return <AlertCircle className="h-16 w-16 sm:h-20 sm:w-20 text-red-400" />
      default:
        return (
          <div className="relative group">
            <div className="p-4 rounded-3xl bg-gradient-surface border border-border/50 group-hover:border-primary/30 transition-all duration-300">
              <Upload className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground group-hover:text-primary transition-colors animate-float" />
            </div>
            <Sparkles className="absolute -top-1 -right-1 h-6 w-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
          </div>
        )
    }
  }

  const getTitle = () => {
    switch (dragState) {
      case 'dragOver':
        return 'Drop it like it\'s hot! 🔥'
      case 'processing':
        return 'Processing your masterpiece...'
      case 'error':
        return 'Oops! Wrong file type'
      default:
        return 'Upload Your Image'
    }
  }

  const getDescription = () => {
    switch (dragState) {
      case 'dragOver':
        return 'Release to start the magic ✨'
      case 'processing':
        return 'Preparing your image for transformation'
      case 'error':
        return 'Please try again with a valid image file'
      default:
        return 'Drag & drop your image here, or click to browse your files'
    }
  }

  return (
    <div className={cn('relative', className)}>
      <div
        className={cn(
          'relative overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-500 ease-out',
          'cursor-pointer group',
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
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '30px 30px'
          }} />
        </div>
        
        {/* Main content */}
        <div className="relative z-10 flex flex-col items-center justify-center p-8 sm:p-12 lg:p-16 text-center min-h-[280px] sm:min-h-[320px]">
          <div className="mb-6 sm:mb-8">
            {getIconComponent()}
          </div>
          
          <h3 className="text-xl font-bold mb-3 sm:mb-4">
            {getTitle()}
          </h3>
          
          <p className="text-base text-muted-foreground mb-8 sm:mb-10 max-w-sm leading-relaxed">
            {getDescription()}
          </p>
          
          <div className="space-y-4 w-full max-w-sm">
            <Button
              variant="primary"
              size="lg"
              disabled={isProcessing}
              className="w-full h-12 sm:h-14 text-lg font-semibold shadow-glow-hover group"
            >
              {isProcessing ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Processing...
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <FileImage className="h-5 w-5 transition-transform group-hover:scale-110" />
                  Choose Your Image
                </div>
              )}
            </Button>
            
            <div className="flex items-center justify-center gap-2 text-xs text-subtle">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-green-400" />
                <span>JPEG, PNG, GIF, WebP</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-blue-400" />
                <span>Max 50MB</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Shimmer effect */}
        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out">
          <div className="h-full w-20 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12" />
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
      
      {/* Processing overlay */}
      {isProcessing && (
        <div className="absolute inset-0 glass-morphism rounded-3xl flex items-center justify-center z-20">
          <div className="text-center">
            <div className="animate-pulse-glow p-4 rounded-2xl bg-gradient-primary/20 mb-4 mx-auto w-fit">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="text-base font-semibold">Processing Image</p>
            <p className="text-sm text-muted-foreground">Please wait...</p>
          </div>
        </div>
      )}
    </div>
  )
}