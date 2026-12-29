
import React from 'react'
import {
  useCurrentFrame,
  interpolate,
  Easing,
  Img,
  staticFile,
} from 'remotion'
import { ThreeDText } from './ThreeDText'

export const WebsiteShowcase = () => {
  const frame = useCurrentFrame()

  const laptopX = interpolate(frame, [0, 40], [500, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  })

  const laptopRotateY = interpolate(
    frame,
    [0, 70],
    [14, 0],
    { extrapolateRight: 'clamp' }
  ) + Math.sin(frame / 75) * 4

  const phoneOpacity = interpolate(frame, [35, 75], [0, 1], {
    extrapolateRight: 'clamp',
  })

  const phoneY = interpolate(frame, [35, 75], [180, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateRight: 'clamp',
  })

  // Website screenshot transitions repeat smoothly.
  const cycleFrame = frame % 360

  const firstImageOpacity = interpolate(
    cycleFrame,
    [0, 25, 155, 185, 335, 360],
    [0, 1, 1, 0, 0, 0],
    { extrapolateRight: 'clamp' }
  )

  const secondImageOpacity = interpolate(
    cycleFrame,
    [155, 185, 335, 360],
    [0, 1, 1, 0],
    { extrapolateRight: 'clamp' }
  )

  const messageOpacity = interpolate(
    frame,
    [200, 240, 320, 360],
    [0, 1, 1, 1],
    { extrapolateRight: 'clamp' }
  )

  const glowOpacity = interpolate(
    frame % 180,
    [0, 90, 180],
    [0.25, 0.65, 0.25]
  )

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background:
          'radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #FFFDF8 42%, #F6E8C2 78%, #E4C77E 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: 'absolute',
          width: 1100,
          height: 650,
          borderRadius: '50%',
          background: '#D8AE55',
          filter: 'blur(150px)',
          opacity: glowOpacity * 0.15,
        }}
      />

      {/* Heading */}
      <ThreeDText
        style={{
          position: 'absolute',
          top: 90,
          fontSize: 58,
          color: '#584018',
          letterSpacing: 5,
          fontWeight: 'bold',
        }}
      >
        අපගේ නිල වෙබ් අඩවිය
      </ThreeDText>

      {/* Laptop */}
      <div
        style={{
          width: 1120,
          height: 650,
          position: 'relative',
          transform: `perspective(1600px) rotateY(${laptopRotateY}deg) rotateX(3deg) translateX(${laptopX}px) translateY(${Math.sin(frame / 24) * 7}px)`,
          transformStyle: 'preserve-3d',
          marginTop: 100,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: 590,
            border: '12px solid #D5C6A2',
            borderRadius: 24,
            background: '#13090B',
            transformStyle: 'preserve-3d',
            overflow: 'hidden',
            boxShadow:
              '0 45px 90px rgba(0,0,0,0.6), inset 0 0 18px rgba(232,200,120,0.2)',
          }}
        >
          <Img
            src={staticFile('website-home.png')}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: firstImageOpacity,
            }}
          />

          <Img
            src={staticFile('website-products.png')}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: secondImageOpacity,
            }}
          />
        </div>

        {/* Laptop Base */}
        <div
          style={{
            position: 'absolute',
            bottom: 30,
            left: -60,
            width: 1240,
            height: 24,
            background: 'linear-gradient(#D8C9A8, #8C7856)',
            borderRadius: '5px 5px 35px 35px',
          }}
        />
      </div>

      {/* Mobile */}
      <div
        style={{
          position: 'absolute',
          right: 190,
          bottom: 170,
          width: 230,
          height: 430,
          padding: 9,
          border: '7px solid #D5C6A2',
          borderRadius: 35,
          background: '#16080C',
          opacity: phoneOpacity,
          transform: `perspective(900px) rotateY(${ -12 + Math.sin(frame / 34) * 3 }deg) rotateX(4deg) translateY(${phoneY + Math.sin(frame / 19) * 7}px)`,
          transformStyle: 'preserve-3d',
          overflow: 'hidden',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        <Img
          src={staticFile('website-home.png')}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: 20,
          }}
        />
      </div>

      {/* Bottom Message */}
      <ThreeDText
        style={{
          position: 'absolute',
          bottom: 65,
          color: '#51401E',
          fontSize: 40,
          fontWeight: 600,
          opacity: messageOpacity,
        }}
      >
        ඔබේ ආරාධනාව තෝරාගන්න. අප සමඟ සම්බන්ධ වන්න.
      </ThreeDText>
    </div>
  )
}
