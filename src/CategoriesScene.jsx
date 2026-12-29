
import React from 'react'
import {
  useCurrentFrame,
  interpolate,
  Easing,
  Img,
  staticFile,
} from 'remotion'
import { ThreeDText } from './ThreeDText'

const categories = [
  {
    title: 'WEDDING \n INVITATIONS',
    subtitle: 'ඔබේ ආදර කතාවේ\nසුන්දර ආරම්භය',
    image: 'wedding.png',
  },
  {
    title: 'ENGAGEMENT \n INVITATIONS',
    subtitle: 'නව ජීවිතයකට\nආදරණීය ඇරයුමක්',
    image: 'engagement.png',
  },
  {
    title: 'BIRTHDAY \n INVITATIONS',
    subtitle: 'සතුට පිරුණු\nවිශේෂ දිනයක් \nසඳහා',
    image: 'birthday.png',
  },
  {
    title: 'CORPORATE \n INVITATIONS',
    subtitle: 'වෘත්තීයමය උත්සව\nසඳහා',
    image: 'corporate.png',
  },
  {
    title: 'SPECIAL \n INVITATIONS',
    subtitle: 'සෑම විශේෂ \n මොහොතක්\nවෙනුවෙන්ම',
    image: 'special-event.png',
  },
]

export const CategoriesScene = () => {
  const frame = useCurrentFrame()

const activeIndex = Math.min(Math.floor(frame / 180), categories.length - 1)
const localFrame = frame % 180
const active = categories[activeIndex]

  const imageOpacity = interpolate(
  localFrame,
  [0, 20, 155, 180],
  [0, 1, 1, 0],
  { extrapolateRight: 'clamp' }
)

const imageScale = interpolate(
  localFrame,
  [0, 180],
  [1.08, 1],
  { extrapolateRight: 'clamp' }
)

  const imageTilt = interpolate(
    localFrame,
    [0, 35],
    [16, 0],
    { extrapolateRight: 'clamp' }
  ) + Math.sin(frame / 30) * 3

  const textY = interpolate(
    localFrame,
    [0, 20],
    [14, 0],
    {
      easing: Easing.out(Easing.cubic),
      extrapolateRight: 'clamp',
    }
  )

  const textScale = interpolate(localFrame, [0, 20], [0.98, 1], {
    extrapolateRight: 'clamp',
  })

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background:
          'radial-gradient(ellipse at 50% 42%, #FFFFFF 0%, #FFFDF8 42%, #F6E8C2 78%, #E4C77E 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        fontFamily: 'sans-serif',
        overflow: 'hidden',
      }}
    >
      {/* Gold border */}
      <div
        style={{
          position: 'absolute',
          inset: 45,
          border: '1px solid rgba(189,145,59,0.5)',
          borderRadius: 20,
        }}
      />

      {/* Heading */}
      <ThreeDText
        style={{
          position: 'absolute',
          top: 65,
          color: '#59421B',
          fontSize: 48,
          letterSpacing: 8,
        }}
      >
        OUR COLLECTION
      </ThreeDText>

      {/* Invitation image */}
      <div
        style={{
          width: 570,
          height: 720,
          position: 'absolute',
          left: 230,
          top: 180,
          border: '8px solid #D5C6A2',
          borderRadius: 25,
          overflow: 'hidden',
          boxShadow: '0 40px 90px rgba(0,0,0,0.65)',
          opacity: imageOpacity,
          transform: `perspective(1300px) rotateY(${imageTilt}deg) rotateX(3deg) translateY(${Math.sin(frame / 24) * 7}px)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <Img
          src={staticFile(`images/${active.image}`)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: `scale(${imageScale})`,
          }}
        />
      </div>

      {/* Category details */}
      <div
        style={{
          position: 'absolute',
          left: 920,
          right: 130,
          top: 390,
          transform: `perspective(1000px) rotateY(-4deg) translateY(${textY}px) scale(${textScale})`,
          transformStyle: 'preserve-3d',
        }}
      >
        <ThreeDText
          style={{
            color: '#513A15',
            fontSize: 72,
            fontWeight: 600,
            letterSpacing: 5,
          }}
        >
          {active.title}
        </ThreeDText>

        <div
          style={{
            width: 280,
            height: 2,
            marginTop: 35,
            background:
              'linear-gradient(90deg, #E8C878, transparent)',
          }}
        />

        <ThreeDText
          style={{
            color: '#554018',
            fontSize: 42,
            marginTop: 35,
            lineHeight: 1.7,
            width: '100%',
            whiteSpace: 'pre-line',
          }}
        >
          {active.subtitle}
        </ThreeDText>

        <ThreeDText
          style={{
            color: '#946B1F',
            fontSize: 30,
            marginTop: 55,
            letterSpacing: 4,
          }}
        >
          ARADHANA INVITATIONS
        </ThreeDText>
      </div>

      {/* Progress indicators */}
      <div
        style={{
          position: 'absolute',
          bottom: 75,
          display: 'flex',
          gap: 15,
        }}
      >
        {categories.map((item, index) => (
          <div
            key={item.title}
            style={{
              width: index === activeIndex ? 55 : 18,
              height: 7,
              borderRadius: 10,
              background:
                index === activeIndex ? '#C59A42' : '#D8C89F',
            }}
          />
        ))}
      </div>
    </div>
  )
}
