import { cn } from "@/lib/utils"

interface LogoProps {
  width?: string | number
  height?: string | number
  className?: string
}

function spacingToRem(n: string | number) {
  return `${Number(n) * 0.25}rem`
}

export default function Logo({
  width = 20,
  height = 12,
  className,
}: LogoProps) {
  return (
    <img
      src="/logo-horizontal.png"
      alt=""
      className={cn("object-contain", className)}
      style={{ width: spacingToRem(width), height: spacingToRem(height) }}
    />
  )
}
