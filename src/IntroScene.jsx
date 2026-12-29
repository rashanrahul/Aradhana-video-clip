
import React from 'react'
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from 'remotion'
import { BrandLogo } from './BrandLogo'
import { ThreeDText } from './ThreeDText'

export const IntroScene = () => {
  const frame = useCurrentFrame()

  const backgroundOpacity = interpolate(
    frame,
    [0, 35],
    [0, 1],
    { extrapolateRight: 'clamp' }
  )

  const logoOpacity = interpolate(
    frame,
    [30, 75],
    [0, 1],
    { extrapolateRight: 'clamp' }
  )

  const logoScale = interpolate(
    frame,
    [30, 90],
    [0.7, 1],
    {
      easing: Easing.out(Easing.back(1.3)),
      extrapolateRight: 'clamp',
    }
  )

  const logoTilt = interpolate(
    frame,
    [30, 100, 190],
    [18, -4, 0],
    { extrapolateRight: 'clamp' }
  )

  const taglineOpacity = interpolate(
    frame,
    [100, 145],
    [0, 1],
    { extrapolateRight: 'clamp' }
  )

  const taglineY = interpolate(
    frame,
    [100, 145],
    [35, 0],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: 'clamp',
    }
  )

  const dividerScale = interpolate(frame, [100, 145], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const closingOpacity = interpolate(
    frame,
    [315, 360],
    [1, 0],
    { extrapolateRight: 'clamp' }
  )

  const particles = Array.from({ length: 45 }, (_, i) => {
    const x = (i * 137.5) % 100
    const y = (i * 83.7) % 100
    const size = 2 + (i % 4)

    const movement = Math.sin(frame / 22 + i) * 18

    const opacity =
      0.25 + Math.abs(Math.sin(frame / 30 + i)) * 0.65

    return {
      x,
      y,
      size,
      movement,
      opacity,
    }
  })

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        background:
          'radial-gradient(ellipse at 50% 38%, #FFFFFF 0%, #FFFDF8 38%, #F8EBCB 72%, #E6CB88 100%)',
        opacity: backgroundOpacity,
        fontFamily: 'sans-serif',
      }}
    >
      {/* Gold particles */}
      {particles.map((particle, index) => (
        <div
          key={index}
          style={{
            position: 'absolute',
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            borderRadius: '50%',
            background: '#BD913B',
            opacity: particle.opacity,
            transform: `translateY(${particle.movement}px)`,
            boxShadow: '0 0 14px rgba(189,145,59,0.75)',
          }}
        />
      ))}

      {/* Decorative gold frame */}
      <div
        style={{
          position: 'absolute',
          inset: 55,
          border: '2px solid rgba(189,145,59,0.62)',
          borderRadius: 18,
          boxShadow: 'inset 0 0 55px rgba(189,145,59,0.12)',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 75,
          border: '1px solid rgba(189,145,59,0.32)',
          borderRadius: 12,
        }}
      />

      <div
        style={{
          opacity: logoOpacity * closingOpacity,
          transform: `perspective(1200px) rotateY(${logoTilt + Math.sin(frame / 48) * 2}deg) rotateX(3deg) translateY(${Math.sin(frame / 18) * 7}px) scale(${logoScale})`,
          marginBottom: 4,
        }}
      >
        <BrandLogo size={300} />
      </div>

      {/* Gold divider */}
      <div
        style={{
          width: 300,
          height: 2,
          marginTop: 45,
          background:
            'linear-gradient(90deg, transparent, #E8C878, transparent)',
          opacity: taglineOpacity,
          transform: `scaleX(${dividerScale})`,
        }}
      />

      {/* Sinhala tagline */}
      <ThreeDText
        style={{
          color: '#554018',
          fontSize: 48,
          fontWeight: 700,
          marginTop: 35,
          opacity: taglineOpacity * closingOpacity,
          transform: `translateY(${taglineY}px)`,
          letterSpacing: 2,
        }}
      >
        ඔබේ සෑම ආරාධනාවක්ම සුවිශේෂී කරමු!
      </ThreeDText>

      {/* Bottom ornament */}
      <div
        style={{
          position: 'absolute',
          bottom: 115,
          color: '#A87922',
          fontSize: 28,
          letterSpacing: 15,
          opacity: taglineOpacity * closingOpacity,
        }}
      >
        ◆ ✦ ◆
      </div>
    </div>
  )
}
