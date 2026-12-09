import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cn } from "@/lib/utils"

export const Button = React.forwardRef(
  (
    { className, variant = "default", size = "default", asChild = false, ...props },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"

    const base =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-[13.5px] font-medium leading-none transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:shrink-0"

    const variants = {
      default:
        "bg-foreground text-background hover:bg-foreground/90",
      primary:
        "bg-primary text-primary-foreground hover:bg-primary/90",
      secondary:
        "bg-surface-2 text-foreground hover:bg-muted border border-transparent",
      outline:
        "border border-border bg-background text-foreground hover:border-border-strong hover:bg-surface",
      ghost:
        "text-muted-foreground hover:bg-surface-2 hover:text-foreground",
      link:
        "text-foreground underline-offset-4 hover:underline",
    }

    const sizes = {
      default: "h-10 px-4",
      sm: "h-8 px-3 text-[12.5px]",
      lg: "h-11 px-5",
      icon: "h-9 w-9 p-0",
    }

    return (
      <Comp
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"
