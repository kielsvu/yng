'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

const members = [
  { slug: 'yjhn', name: 'YJHN', image: '/assets/PP.png' },
  { slug: 'ykiel', name: 'YKIEL', image: '/assets/profile.png' },
  { slug: 'ysam', name: 'YSAM', image: '/assets/PP2.png' },
]

export default function HomePage() {
  return (
    <main className="yng-home">
      <header className="yng-header">
        <Link href="/" className="yng-wordmark" aria-label="YNG home">YNG<span>.</span></Link>
        <span className="yng-header-note">WORLDWIDE</span>
      </header>

      <section className="ys-section" aria-labelledby="ys-title">
        <motion.div
          className="ys-heading"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="ys-eyebrow">THE PEOPLE BEHIND YNG</p>
          <h1 id="ys-title">Y’s</h1>
          <p className="ys-description">Meet the members.</p>
        </motion.div>

        <div className="ys-members">
          {members.map((member, index) => (
            <motion.div
              key={member.slug}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 + index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link href={`/${member.slug}`} className="ys-member">
                <span className="ys-avatar-wrap">
                  <Image
                    src={member.image}
                    alt={`${member.name} profile`}
                    fill
                    sizes="(max-width: 640px) 112px, 148px"
                    className="ys-avatar"
                    priority
                  />
                  <span className="ys-avatar-ring" />
                </span>
                <span className="ys-member-name">{member.name}</span>
                <span className="ys-member-link">VIEW PROFILE <span aria-hidden="true">↗</span></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="yng-footer">
        <span>YNG WORLDWIDE</span>
        <span>© {new Date().getFullYear()} YNG</span>
      </footer>
    </main>
  )
}
