
import React from 'react'
import {
  useCurrentFrame,
  interpolate,
  Easing,
} from 'remotion'
import { BrandLogo } from './BrandLogo'
import { ThreeDText } from './ThreeDText'

export const FinalScene = () => {
  const frame = useCurrentFrame()

  const logoOpacity = interpolate(frame, [0, 35], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const logoScale = interpolate(frame, [0, 55, 120], [0.8, 1.04, 1], {
    extrapolateRight: 'clamp',
  })

  const logoTilt = interpolate(frame, [0, 65, 150], [16, -3, 0], {
    extrapolateRight: 'clamp',
  })

  const titleOpacity = interpolate(frame, [30, 70], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const buttonOpacity = interpolate(frame, [90, 125], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const buttonY = interpolate(frame, [90, 125], [40, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  })

  const buttonScale = 1 + Math.sin(frame / 12) * 0.025

  const particles = Array.from({ length: 55 }, (_, i) => ({
    x: (i * 137.5) % 100,
    y: (i * 83.7) % 100,
    size: 2 + (i % 4),
    opacity: 0.2 + Math.abs(Math.sin(frame / 25 + i)) * 0.6,
    movement: Math.sin(frame / 20 + i) * 20,
  }))

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
        background:
          'radial-gradient(ellipse at 50% 38%, #FFFFFF 0%, #FFFDF8 40%, #F7E9C5 76%, #E3C77F 100%)',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Gold particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: '#BD913B',
            opacity: p.opacity,
            transform: `translateY(${p.movement}px)`,
            boxShadow: '0 0 14px rgba(189,145,59,0.75)',
          }}
        />
      ))}

      {/* Luxury Frame */}
      <div
        style={{
          position: 'absolute',
          inset: 55,
          border: '2px solid rgba(189,145,59,0.62)',
          borderRadius: 20,
        }}
      />

      <div
        style={{
          opacity: logoOpacity,
          transform: `perspective(1200px) rotateY(${logoTilt + Math.sin(frame / 44) * 2}deg) rotateX(3deg) translateY(${Math.sin(frame / 17) * 6}px) scale(${logoScale})`,
          marginBottom: 6,
        }}
      >
        <BrandLogo size={230} />
      </div>

      {/* Tagline */}
      <ThreeDText
        style={{
          color: '#554018',
          fontSize: 48,
          fontWeight: 700,
          marginTop: 45,
          opacity: titleOpacity,
        }}
      >
        ඔබේ සෑම ආරාධනාවක්ම සුවිශේෂී කරමු!
      </ThreeDText>

      {/* Gold Divider */}
      <div
        style={{
          width: 350,
          height: 2,
          marginTop: 35,
          background:
            'linear-gradient(90deg, transparent, #BD913B, transparent)',
          opacity: titleOpacity,
        }}
      />

      {/* Website CTA */}
      <ThreeDText
        style={{
          marginTop: 45,
          padding: '18px 55px',
          border: '2px solid #B88B34',
          borderRadius: 50,
          background: 'linear-gradient(145deg, #FFF4D5, #DDB85F)',
          color: '#503915',
          fontSize: 32,
          letterSpacing: 2,
          opacity: buttonOpacity,
          transform: `perspective(700px) rotateX(8deg) translateY(${buttonY}px) scale(${buttonScale})`,
          boxShadow: '0 18px 34px rgba(112,79,20,0.28)',
        }}
      >
        VISIT OUR WEBSITE
      </ThreeDText>

      <ThreeDText
        style={{
          color: '#554018',
          fontSize: 30,
          marginTop: 22,
          opacity: buttonOpacity,
        }}
      >
        aradhana-invitation.vercel.app
      </ThreeDText>

      {/* WhatsApp Contact */}
      <div
        style={{
          marginTop: 35,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          opacity: buttonOpacity,
          transform: `translateY(${buttonY}px)`,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: '50%',
            background: '#25D366',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 32,
            fontWeight: 'bold',
          }}
        >
          W
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <ThreeDText
            style={{
              color: '#554018',
              fontSize: 24,
              letterSpacing: 2,
            }}
          >
            CONTACT US ON WHATSAPP
          </ThreeDText>

          <ThreeDText
            style={{
              color: '#8E661B',
              fontSize: 36,
              fontWeight: 'bold',
              letterSpacing: 2,
            }}
          >
            +94 70 793 7390
          </ThreeDText>
        </div>
      </div>
    </div>
  )
}
