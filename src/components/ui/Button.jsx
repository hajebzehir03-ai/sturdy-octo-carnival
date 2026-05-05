import React from 'react'

// Bottone riusabile con varianti
export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = {
    primary: 'bg-accent hover:bg-accentHover text-white',
    ghost: 'bg-transparent hover:bg-panel text-textPrimary border border-border',
    subtle: 'bg-panel hover:bg-border text-textPrimary',
    danger: 'bg-red-600 hover:bg-red-500 text-white'
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
