import Link from 'next/link';

export default function Navbar() {
  return (
    <nav style={{ backgroundColor: 'var(--primary-color)', color: 'var(--secondary-color)', padding: '1rem 0', boxShadow: 'var(--shadow-md)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container flex justify-between items-center">
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem', letterSpacing: '-0.5px' }}>
          <span style={{ fontSize: '1.75rem' }}>🩸</span> BloodConnect
        </Link>
        <div className="flex gap-6 items-center" style={{ fontWeight: 500 }}>
          <Link href="/" style={{ padding: '0.5rem', transition: 'var(--transition)' }}>Home</Link>
          <Link href="/register" style={{ padding: '0.5rem', transition: 'var(--transition)' }}>Register Donor</Link>
          <Link href="/search" style={{ padding: '0.5rem', transition: 'var(--transition)' }}>Search</Link>
          <Link href="/request" style={{ padding: '0.5rem', transition: 'var(--transition)' }}>Request Blood</Link>
          <Link href="/admin" style={{ padding: '0.5rem', transition: 'var(--transition)', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 'var(--radius-md)' }}>Admin</Link>
        </div>
      </div>
    </nav>
  );
}
