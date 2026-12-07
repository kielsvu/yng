'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { motion } from 'framer-motion'
import Lanyard from '@/components/band/Lanyard'

type MediaItem =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; alt: string }

type Member = {
  name: string
  image: string
  backImage: string
  media: MediaItem[]
}

const sharedBand = '/assets/bandd.png'

const members: Record<string, Member> = {
  yjhn: {
    name: 'YJHN',
    image: '/assets/PP.png',
    backImage: '/assets/yjhn-back.png',
    media: [],
  },
  ykiel: {
    name: 'YKIEL',
    image: '/assets/profile.png',
    backImage: '/assets/ykiel-back.png',
    media: [
      {
        type: 'video',
        src: '/thingz/ykiel.mp4',
        alt: 'YKIEL video',
      },
    ],
  },
  ysam: {
    name: 'YSAM',
    image: '/assets/PP2.png',
    backImage: '/assets/ysam-back.png',
    media: [],
  },
}
  
function formatTime(time: number) {
  if (!Number.isFinite(time)) return '0:00'

  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function MemberVideo({ src, alt }: { src: string; alt: string }) {
  const playerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [fullscreen, setFullscreen] = useState(false)

  const togglePlayback = useCallback(async () => {
    const video = videoRef.current
    if (!video) return

    try {
      if (video.paused) {
        video.muted = false
        await video.play()
      } else {
        video.pause()
      }
    } catch (error) {
      console.error('Video playback failed:', error)
    }
  }, [])

  const toggleFullscreen = useCallback(async () => {
    const player = playerRef.current
    const video = videoRef.current

    if (!player || !video) return

    const doc = document as Document & {
      webkitFullscreenElement?: Element | null
      webkitExitFullscreen?: () => Promise<void> | void
    }

    const element = player as HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void> | void
    }

    const isFullscreen =
      document.fullscreenElement === player ||
      doc.webkitFullscreenElement === player

    try {
      if (isFullscreen) {
        if (document.exitFullscreen) {
          await document.exitFullscreen()
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen()
        }
        return
      }

      if (player.requestFullscreen) {
        await player.requestFullscreen()
      } else if (element.webkitRequestFullscreen) {
        await element.webkitRequestFullscreen()
      } else {
        const mobileVideo = video as HTMLVideoElement & {
          webkitEnterFullscreen?: () => void
        }

        mobileVideo.webkitEnterFullscreen?.()
      }
    } catch (error) {
      console.error('Fullscreen failed:', error)
    }
  }, [])

  const seekVideo = (value: number) => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = value
    setCurrentTime(value)
  }

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    // Always start paused. Do not autoplay when the video enters view.
    video.pause()
    video.muted = false

    return () => {
      video.pause()
    }
  }, [src])

  useEffect(() => {
    const handleFullscreenChange = () => {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null
      }

      setFullscreen(
        document.fullscreenElement === playerRef.current ||
        doc.webkitFullscreenElement === playerRef.current
      )
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange)
    }
  }, [])

  return (
    <div
      ref={playerRef}
      className={`member-video-player${fullscreen ? ' is-fullscreen' : ''}`}
    >
      <video
        ref={videoRef}
        className="member-media-video"
        muted={false}
        autoPlay={false}
        playsInline
        loop
        preload="metadata"
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        onClick={togglePlayback}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={event =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={event =>
          setDuration(event.currentTarget.duration || 0)
        }
        onDurationChange={event =>
          setDuration(event.currentTarget.duration || 0)
        }
        aria-label={alt}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support video playback.
      </video>

      {!playing && (
        <button
          type="button"
          className="member-video-center-play"
          onClick={togglePlayback}
          aria-label="Play video"
        >
          ▶
        </button>
      )}

      <div className="member-video-controls">
        <button
          type="button"
          className="member-video-button"
          onClick={togglePlayback}
          aria-label={playing ? 'Pause video' : 'Play video'}
        >
          {playing ? 'Ⅱ' : '▶'}
        </button>

        <span className="member-video-time">
          {formatTime(currentTime)}
        </span>

        <input
          className="member-video-progress"
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={Math.min(currentTime, duration || 0)}
          onChange={event => seekVideo(Number(event.target.value))}
          aria-label="Video progress"
          style={{
            '--video-progress': `${
              duration > 0 ? (currentTime / duration) * 100 : 0
            }%`,
          } as CSSProperties}
        />

        <span className="member-video-time">
          {formatTime(duration)}
        </span>

        <button
          type="button"
          className="member-video-button fullscreen-button"
          onClick={toggleFullscreen}
          aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
        >
          {fullscreen ? '⤢' : '⛶'}
        </button>
      </div>
    </div>
  )
}

export default function MemberProfilePage() {
  const { slug } = useParams<{ slug: string }>()
  const member = members[slug]

  if (!member) {
    return (
      <main className="member-page">
        <header className="member-header">
          <Link href="/" className="yng-wordmark">
            YNG<span>.</span>
          </Link>
          <Link href="/" className="member-back">
            ← <span>BACK TO Y’S</span>
          </Link>
        </header>

        <section className="member-content">
          <p className="ys-eyebrow">YNG WORLDWIDE</p>
          <h1 className="member-heading">PROFILE NOT FOUND</h1>
        </section>
      </main>
    )
  }

  return (
    <main className="member-page">
      <header className="member-header">
        <Link href="/" className="yng-wordmark">
          YNG<span>.</span>
        </Link>
        <Link href="/" className="member-back">
          ← <span>BACK TO Y’S</span>
        </Link>
      </header>

      <section className="member-content">
        <motion.div
          className="member-heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
        >
          <p className="ys-eyebrow">YNG WORLDWIDE · MEMBER PROFILE</p>
          <h1>{member.name}</h1>
        </motion.div>

        <motion.div
          className="member-lanyard"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.03, ease: 'easeOut' }}
        >
          <Lanyard
            frontImage={member.image}
            backImage={member.backImage}
            strapImage={sharedBand}
            imageFit="cover"
            orientation="portrait"
            finish="glossy"
            cardColor="#111111"
            strapColor="#171717"
            strapLength={0.58}
            strapWidth={0.64}
            size={0.82}
            gravity={0.9}
            damping={0.58}
            elasticity={0.48}
            breeze={0.12}
            interactive
            intro
            className="member-lanyard-canvas"
          />
        </motion.div>

        {member.media.length > 0 && (
          <motion.section
            className="member-gallery"
            aria-label={`${member.name} media gallery`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="member-gallery-heading">
              <div>
                <p className="ys-eyebrow">PERSONAL COLLECTION</p>
                <h2>Gallery<span>.</span></h2>
              </div>
            </div>

            <div className="member-gallery-grid">
              {member.media.map((item, index) => (
                <figure
                  className="member-media-item"
                  key={`${item.src}-${index}`}
                >
                  {item.type === 'image' ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1600}
                      height={900}
                      sizes="(max-width: 1200px) 100vw, 1100px"
                      className="member-media-image"
                    />
                  ) : (
                    <MemberVideo src={item.src} alt={item.alt} />
                  )}
                </figure>
              ))}
            </div>
          </motion.section>
        )}
      </section>

      <footer className="member-footer">
        <span>YNG WORLDWIDE</span>
        <span>© {new Date().getFullYear()} YNG</span>
      </footer>
    </main>
  )
    }
      
