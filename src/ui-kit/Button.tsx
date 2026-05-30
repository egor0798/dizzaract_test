import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost' | 'icon'
  size?: 'sm' | 'md'
}

export const Button: React.FC<Props> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5462FD]/60'

  const variants = {
    primary: 'bg-[#5462FD] text-white hover:bg-[#4451E8] active:bg-[#3340D7]',
    ghost: 'bg-transparent text-[#FAFAFA] hover:bg-white/10 active:bg-white/15',
    icon: 'bg-transparent text-[#A3A3A3] hover:bg-white/10 hover:text-[#FAFAFA] active:bg-white/15 p-2 rounded-md',
  }

  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2 text-sm' }
  const sizeClass = variant === 'icon' ? '' : sizes[size]

  return (
    <button className={`${base} ${variants[variant]} ${sizeClass} ${className}`} {...props}>
      {children}
    </button>
  )
}
