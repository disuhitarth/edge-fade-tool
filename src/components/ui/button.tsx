import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    const baseClasses = "inline-flex items-center justify-center whitespace-nowrap rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-95"
    
    const variants = {
      default: "bg-gradient-surface text-foreground hover:bg-surface border border-border shadow-hover hover:shadow-lg",
      primary: "bg-gradient-primary text-white hover:shadow-glow-lg shadow-glow relative overflow-hidden group",
      secondary: "bg-surface/80 text-muted-foreground hover:bg-surface hover:text-foreground border border-border/50 shadow-hover",
      outline: "border-2 border-border bg-transparent hover:bg-gradient-glow/10 hover:border-primary/50 shadow-hover",
      ghost: "hover:bg-gradient-glow/10 hover:text-foreground",
    }
    
    const sizes = {
      default: "h-11 px-6 py-2 text-sm",
      sm: "h-9 px-4 text-xs",
      lg: "h-14 px-8 text-base",
    }
    
    const isPrimary = variant === 'primary'
    
    return (
      <button
        className={cn(
          baseClasses,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {isPrimary && (
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
        )}
        <span className="relative z-10 flex items-center gap-2">
          {props.children}
        </span>
      </button>
    )
  }
)

Button.displayName = "Button"

export { Button }