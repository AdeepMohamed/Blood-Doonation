import Link from 'next/link';

export default function Home() {
  return (
    <div className="container">
      <div className="flex flex-col items-center justify-center text-center p-12" style={{ minHeight: 'calc(100vh - 80px)' }}>
        <div style={{ padding: '2rem', backgroundColor: '#fee2e2', borderRadius: '50%', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', boxShadow: 'var(--shadow-lg)' }}>
          <span style={{ fontSize: '4rem' }}>🩸</span>
        </div>
        <h1 style={{ fontSize: '4rem', marginBottom: '1rem', color: 'var(--primary-color)', letterSpacing: '-1px', lineHeight: 1.1 }}>Give Blood, Save Lives</h1>
        <p className="text-muted" style={{ fontSize: '1.25rem', maxWidth: '600px', marginBottom: '3rem' }}>
          Welcome to BloodConnect. Every drop counts. By donating blood, you're giving someone another chance at life. Join our community of real-life heroes today.
        </p>
        
        <div className="grid grid-cols-3 gap-6" style={{ width: '100%', maxWidth: '1000px' }}>
          <div className="card flex flex-col items-center text-center">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Become a Donor</h2>
            <p className="text-muted mb-8" style={{ flexGrow: 1 }}>Register yourself as a blood donor and help us build a reliable network mapping.</p>
            <Link href="/register" className="btn btn-primary" style={{ width: '100%' }}>Register Donor</Link>
          </div>
          
          <div className="card flex flex-col items-center text-center">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Find Donors</h2>
            <p className="text-muted mb-8" style={{ flexGrow: 1 }}>Search our secure database for available donors matching your needed blood group.</p>
            <Link href="/search" className="btn btn-outline" style={{ width: '100%' }}>Search Donors</Link>
          </div>

          <div className="card flex flex-col items-center text-center">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Request Blood</h2>
            <p className="text-muted mb-8" style={{ flexGrow: 1 }}>In immediate need of blood? Submit a formal request to our administrators quickly.</p>
            <Link href="/request" className="btn btn-primary" style={{ width: '100%' }}>Request Blood</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
