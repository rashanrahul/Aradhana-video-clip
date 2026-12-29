import React from 'react'
import { Img, staticFile } from 'remotion'

export const BrandLogo = ({ size = 320, style }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        padding: 10,
        border: '2px solid #E8C878',
        borderRadius: 30,
        background: '#F1EFDF',
        boxShadow:
          '0 35px 75px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.7)',
        transform: 'perspective(1200px) rotateY(-6deg) rotateX(3deg)',
        transformStyle: 'preserve-3d',
        ...style,
      }}
    >
      <Img
        src={staticFile('aradhana-logo.jpeg')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: 20,
        }}
      />
    </div>
  )
}
