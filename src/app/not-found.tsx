import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="member-page">
      <header className="member-header">
        <Link href="/" className="yng-wordmark">YNG<span>.</span></Link>
        <Link href="/" className="member-back">← <span>BACK TO Y’S</span></Link>
      </header>
      <section className="member-content">
        <p className="ys-eyebrow">YNG WORLDWIDE</p>
        <h1 className="member-heading">PAGE NOT FOUND</h1>
      </section>
      <footer className="member-footer">
        <span>YNG WORLDWIDE</span>
        <span>© {new Date().getFullYear()} YNG</span>
      </footer>
    </main>
  )
}
