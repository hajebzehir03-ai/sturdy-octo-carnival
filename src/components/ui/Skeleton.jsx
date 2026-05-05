import React from 'react'

// Placeholder animato durante il caricamento
export default function Skeleton({ className = '' }) {
  return <div className={`skeleton ${className}`} />
}
