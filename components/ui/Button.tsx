import { type ButtonHTMLAttributes } from 'react'
import Link from 'next/link'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'href'> {
  variant?: 'primary' | 'outline'
  href?: string
}

export function Button({ variant = 'primary', href, children, className = '', ...props }: ButtonProps) {
  const base = 'inline-flex items-center gap-2 px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer'
  const variants = {
    primary: 'bg-accent-red text-text-primary hover:bg-accent-red/80',
    outline: 'border border-text-secondary/30 text-text-primary hover:border-text-primary/60',
  }
  const classes = `${base} ${variants[variant]} ${className}`

  if (href) {
    return <Link href={href} className={classes}>{children}</Link>
  }
  return <button className={classes} {...props}>{children}</button>
}
