
import React from 'react'
import {
  AbsoluteFill,
  Composition,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  Audio,
} from 'remotion'

import { IntroScene } from './IntroScene'
import { WebsiteShowcase } from './WebsiteShowcase'
import { CategoriesScene } from './CategoriesScene'
import { FinalScene } from './FinalScene'


const SceneTransition = ({ children, durationInFrames, fadeDurationInFrames = 15 }) => {
  const frame = useCurrentFrame()

  const opacity = interpolate(
    frame,
    [
      0,
      fadeDurationInFrames,
      durationInFrames - fadeDurationInFrames,
      durationInFrames - 1,
    ],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  )

  const rotateY = interpolate(
    frame,
    [0, fadeDurationInFrames, durationInFrames - fadeDurationInFrames, durationInFrames - 1],
    [8, 0, 0, -8],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  )

  const rotateX = interpolate(
    frame,
    [0, fadeDurationInFrames, durationInFrames - fadeDurationInFrames, durationInFrames - 1],
    [4, 0, 0, -4],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  )

  const scale = interpolate(
    frame,
    [0, fadeDurationInFrames, durationInFrames - fadeDurationInFrames, durationInFrames - 1],
    [0.96, 1, 1, 0.96],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  )

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `perspective(1800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scale})`,
        transformStyle: 'preserve-3d',
        transformOrigin: 'center center',
      }}
    >
      {children}
    </AbsoluteFill>
  )
}


const FinalVideo = () => {

  return (
    
    <>

      {/* Background Music */}
      <Sequence from={0} durationInFrames={2787}>
        <Audio
          src={staticFile('audio/background-music.mp3')}
          volume={0.12}
        />
      </Sequence>

      {/* Voice Part 01 */}
      <Sequence from={0} durationInFrames={895}>
        <Audio src={staticFile('audio/narration-part-01.ogg')} />
      </Sequence>

      {/* Voice Part 02 */}
      <Sequence from={895} durationInFrames={914}>
        <Audio src={staticFile('audio/narration-part-02.ogg')} />
      </Sequence>

      {/* Voice Part 03 */}
      <Sequence from={1809} durationInFrames={978}>
        <Audio src={staticFile('audio/narration-part-03.ogg')} />
      </Sequence>

      {/* Scene 01 - Luxury Brand Introduction */}
      <Sequence from={0} durationInFrames={360}>
        <SceneTransition durationInFrames={360}>
          <IntroScene />
        </SceneTransition>
      </Sequence>

      {/* Scene 02 - Website Showcase */}
      <Sequence from={360} durationInFrames={510}>
        <SceneTransition durationInFrames={510}>
          <WebsiteShowcase />
        </SceneTransition>
      </Sequence>

      {/* Scene 03 - Invitation Categories */}
      <Sequence from={870} durationInFrames={900}>
        <SceneTransition durationInFrames={900}>
          <CategoriesScene />
        </SceneTransition>
      </Sequence>

      {/* Scene 04 - Website Showcase */}
      <Sequence from={1770} durationInFrames={630}>
        <SceneTransition durationInFrames={630}>
          <WebsiteShowcase />
        </SceneTransition>
      </Sequence>

      {/* Scene 05 - Final Call To Action */}
      <Sequence from={2400} durationInFrames={387}>
        <SceneTransition durationInFrames={387}>
          <FinalScene />
        </SceneTransition>
      </Sequence>
    </>
  )
}

export const RemotionRoot = () => {
  return (
    <Composition
      id="AradhanaIntro"
      component={FinalVideo}
      durationInFrames={2787}
      fps={30}
      width={1920}
      height={1080}
    />
  )
}
