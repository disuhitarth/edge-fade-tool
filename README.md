# 🎨 Edge Fade Tool

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/disuhitarth/edge-fade-tool)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8.svg)](https://tailwindcss.com/)

A professional, browser-based image editing tool that applies sophisticated fade effects to images using HTML5 Canvas. Built with modern web technologies for optimal performance and user experience.

![Edge Fade Tool Demo](https://via.placeholder.com/800x400/262d5e/ffffff?text=Edge+Fade+Tool+Demo)

## ✨ Features

### 🔧 **Core Functionality**
- **Three Fade Modes**: Edge, Circular, and Elliptical fade effects
- **Real-time Preview**: Instant visual feedback with debounced processing
- **High-Quality Processing**: Canvas-based image manipulation preserving original quality
- **Multiple Export Formats**: PNG, JPEG, and WebP support
- **Batch Processing Ready**: Scalable architecture for future enhancements

### 🎨 **User Experience**
- **Drag & Drop Upload**: Intuitive file handling with visual feedback
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark Theme**: Professional UI with purple accent colors
- **Smooth Animations**: Floating elements, glow effects, and transitions
- **Accessibility**: WCAG compliant with keyboard navigation support

### 🏗️ **Technical Excellence**
- **TypeScript**: Fully typed codebase for better development experience
- **Modern React**: Hooks-based architecture with performance optimizations
- **Canvas API**: Advanced pixel manipulation algorithms
- **Error Handling**: Comprehensive error boundaries and user feedback
- **File Validation**: Robust file type and size validation

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18.0 or higher
- **npm** 7.0 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/disuhitarth/edge-fade-tool.git

# Navigate to the project directory
cd edge-fade-tool

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🛠️ Technology Stack

### **Frontend Framework**
- **React 18.3.1** - Component-based UI library
- **TypeScript 5.5** - Type-safe JavaScript
- **Vite 7.1.4** - Lightning-fast build tool

### **UI & Styling**
- **Tailwind CSS 3.4** - Utility-first CSS framework
- **Radix UI** - Unstyled, accessible UI primitives
  - `@radix-ui/react-slider` - Fade amount control
  - `@radix-ui/react-toggle-group` - Fade mode selection
- **Lucide React** - Beautiful, customizable icons
- **Sonner** - Toast notifications

### **State Management**
- **React Hooks** - useState, useRef, useCallback, useEffect
- **Custom Hooks** - `useImageProcessor` for image operations

### **Image Processing**
- **HTML5 Canvas API** - Pixel-level image manipulation
- **File API** - Browser-native file handling
- **Blob API** - Binary data processing

## 🏗️ Architecture

### Project Structure
```
edge-fade-tool/
├── src/
│   ├── components/          # React components
│   │   ├── ui/             # Reusable UI primitives
│   │   ├── ImageEditor.tsx # Main application component
│   │   └── ImageUploader.tsx # Drag & drop upload component
│   ├── hooks/              # Custom React hooks
│   │   └── useImageProcessor.ts # Image processing logic
│   ├── lib/                # Utility functions
│   │   ├── imageProcessing.ts # Core image algorithms
│   │   └── utils.ts        # Helper functions
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts        # Application types
│   ├── App.tsx             # Root component
│   ├── main.tsx            # Application entry point
│   └── index.css           # Global styles and design system
├── public/                 # Static assets
├── dist/                   # Production build output
└── docs/                   # Documentation
```

### Core Components

#### **ImageProcessor Class**
```typescript
class ImageProcessor {
  // Canvas-based image manipulation
  processImage(image: HTMLImageElement, options: ImageProcessingOptions): Promise<FadeAlgorithmResult>
  
  // Fade algorithm implementations
  private calculateEdgeDistance(x: number, y: number, width: number, height: number): number
  private calculateCircularDistance(x: number, y: number, width: number, height: number): number
  private calculateEllipticalDistance(x: number, y: number, width: number, height: number): number
}
```

#### **useImageProcessor Hook**
```typescript
const useImageProcessor = () => {
  // State management for image processing
  // Debounced processing for performance
  // Error handling and user feedback
}
```

## 🎯 Fade Algorithms

### **Edge Fade**
Calculates distance from the nearest edge, creating an inward fade effect that respects the image's aspect ratio.

```typescript
private calculateEdgeDistance(x: number, y: number, width: number, height: number): number {
  const distanceFromLeft = x / width
  const distanceFromRight = (width - x) / width
  const distanceFromTop = y / height
  const distanceFromBottom = (height - y) / height
  
  return Math.min(distanceFromLeft, distanceFromRight, distanceFromTop, distanceFromBottom)
}
```

### **Circular Fade**
Creates a perfect circular fade from the center outward, using the minimum dimension as radius.

### **Elliptical Fade**
Generates an elliptical fade that matches the image's aspect ratio for natural-looking results.

## 🎨 Design System

### **Color Palette**
```css
/* Primary Colors */
--primary: hsl(262 83% 58%);        /* Purple */
--background: hsl(240 10% 3.9%);    /* Dark Gray */
--card: hsl(240 10% 8%);            /* Card Background */
--foreground: hsl(0 0% 98%);        /* Text */

/* Gradients */
--gradient-primary: linear-gradient(135deg, hsl(262 83% 58%) 0%, hsl(292 84% 61%) 100%);
```

### **Animations**
- **Float Animation**: Subtle vertical movement (6s ease-in-out)
- **Glow Effect**: Pulsing glow on interactive elements
- **Smooth Transitions**: 300ms duration for hover states
- **Loading States**: Spinning indicators and progress feedback

## 🔧 Development

### **Code Quality**
- **ESLint**: Code linting with React and TypeScript rules
- **Prettier**: Consistent code formatting
- **TypeScript Strict Mode**: Enhanced type checking
- **Git Hooks**: Pre-commit validation

### **Performance Optimizations**
- **Debounced Processing**: Prevents excessive re-renders during slider adjustments
- **Canvas Optimization**: High-quality image processing with minimal memory usage
- **Lazy Loading**: Components loaded on demand
- **Bundle Optimization**: Vite's built-in tree shaking and code splitting

### **Development Commands**
```bash
npm run dev          # Start development server
npm run build        # Create production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run typecheck    # Run TypeScript type checking
```

## 📱 Browser Support

- **Chrome/Chromium** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

*Note: Requires modern browser support for HTML5 Canvas and File APIs*

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Setup
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm test`
5. Commit changes: `git commit -m 'Add amazing feature'`
6. Push to branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**[Hitarth](https://github.com/disuhitarth)**
- Full-Stack Developer
- Specialized in React, TypeScript, and Modern Web Technologies
- Open Source Contributor

## 🙏 Acknowledgments

- **React Team** for the excellent framework
- **Tailwind CSS** for the utility-first CSS framework
- **Radix UI** for accessible UI primitives
- **Vite** for the lightning-fast build tool
- **Open Source Community** for inspiration and support

---

<div align="center">

**[⭐ Star this project](https://github.com/disuhitarth/edge-fade-tool)** if you find it useful!

**[🐛 Report Issues](https://github.com/disuhitarth/edge-fade-tool/issues)** • **[💡 Request Features](https://github.com/disuhitarth/edge-fade-tool/issues)**

Built with ❤️ using **React** + **TypeScript** + **Canvas API**

</div>
