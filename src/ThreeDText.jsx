import React from 'react'

export const ThreeDText = ({ children, style }) => {
  const { transform, ...textStyle } = style ?? {}

  return (
    <div
      style={{
        textShadow:
          '0 1px 0 rgba(255,255,255,0.9), 0 2px 0 rgba(169,124,39,0.65), 0 4px 7px rgba(44,31,10,0.22)',
        fontWeight: 700,
        WebkitTextStroke: '0.25px rgba(62,45,17,0.2)',
        transform: `perspective(1000px) rotateX(3deg)${transform ? ` ${transform}` : ''}`,
        transformOrigin: 'center bottom',
        transformStyle: 'preserve-3d',
        ...textStyle,
      }}
    >
      {children}
    </div>
  )
}
