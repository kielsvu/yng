'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useEffect, useRef } from 'react'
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
  yjhn: {
    name: 'YJHN',
    image: '/assets/PP.png',
    backImage: '/assets/yjhn-back.png',
    media: [],
  },
  ysam: {
    name: 'YSAM',
    image: '/assets/PP2.png',
    backImage: '/assets/ysam-back.png',
    media: [],
  },
}

export default function MemberProfilePage() {
  const { slug } = useParams<{ slug: string }>()
  const member = members[slug]
  const galleryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const gallery = galleryRef.current
    if (!gallery) return

    const videos = gallery.querySelectorAll('video')

    videos.forEach(video => video.pause())

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const video = entry.target as HTMLVideoElement

          if (entry.isIntersecting) {
            void video.play().catch(() => {})
          } else {
            video.pause()
          }
        })
      },
      { threshold: 0.25 }
    )

    videos.forEach(video => observer.observe(video))

    return () => {
      observer.disconnect()
      videos.forEach(video => video.pause())
    }
  }, [slug, member])

  if (!member) {
    return (
      <main className="member-page">
        <header className="member-header">
          <Link href="/" className="yng-wordmark">YNG<span>.</span></Link>
          <Link href="/" className="member-back">← <span>BACK TO Y’S</span></Link>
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
        <Link href="/" className="yng-wordmark">YNG<span>.</span></Link>
        <Link href="/" className="member-back">← <span>BACK TO Y’S</span></Link>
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
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="member-gallery-heading">
              <p className="ys-eyebrow">PERSONAL COLLECTION</p>
              <h2>Gallery<span>.</span></h2>
            </div>

            <div className="member-gallery-grid" ref={galleryRef}>
              {member.media.map((item, index) => (
                <figure className="member-media-item" key={`${item.src}-${index}`}>
                  {item.type === 'image' ? (
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={1600}
                      height={900}
                      sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 360px"
                      className="member-media-image"
                    />
                  ) : (
                    <video
                      className="member-media-video"
                      controls
                      muted
                      autoPlay
                      playsInline
                      loop
                      preload="metadata"
                      aria-label={item.alt}
                    >
                      <source src={item.src} />
                      Your browser does not support video playback.
                    </video>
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
