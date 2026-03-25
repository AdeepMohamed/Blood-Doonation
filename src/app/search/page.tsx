"use client";

import { useState, useEffect } from 'react';

type Donor = {
  id: string;
  name: string;
  age: number;
  blood_group: string;
  phone_number: string;
  location: string;
};

export default function SearchDonors() {
  const [bloodGroup, setBloodGroup] = useState('');
  const [donors, setDonors] = useState<Donor[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchDonors = async (bg?: string) => {
    setLoading(true);
    setError('');
    try {
      const url = bg ? `/api/donors?bloodGroup=${encodeURIComponent(bg)}` : '/api/donors';
      const response = await fetch(url);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch donors');
      }
      
      setDonors(data.donors || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all initially
  useEffect(() => {
    fetchDonors();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    fetchDonors(bloodGroup);
  };

  const clearSearch = () => {
    setBloodGroup('');
    fetchDonors('');
  };

  return (
    <div className="container py-12">
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h1 className="text-center" style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>Find Blood Donors</h1>
        <p className="text-muted text-center mb-8">Search for donors in your area and contact them directly in emergencies.</p>

        <div className="card mb-8">
          <form onSubmit={handleSearch} className="flex gap-4 items-center">
            <div style={{ flexGrow: 1 }}>
              <label className="form-label" htmlFor="search_blood">Filter by Blood Group</label>
              <select id="search_blood" className="form-select" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
                <option value="">All Blood Groups</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
            <div style={{ paddingTop: '1.75rem', display: 'flex', gap: '0.5rem' }}>
              <button type="submit" className="btn btn-primary">Search</button>
              {bloodGroup && (
                <button type="button" onClick={clearSearch} className="btn btn-outline">Clear</button>
              )}
            </div>
          </form>
        </div>

        {error && (
          <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <div style={{ width: '40px', height: '40px', border: '4px solid #f3f3f3', borderTop: '4px solid var(--primary-color)', borderRadius: '50%', margin: '0 auto', animation: 'spin 1s linear infinite' }}></div>
            <p className="text-muted mt-4">Loading donors...</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {donors.length === 0 ? (
              <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', backgroundColor: '#f9f9f9', borderRadius: 'var(--radius-md)' }}>
                <span style={{ fontSize: '3rem', opacity: 0.5 }}>🤷‍♂️</span>
                <p className="text-muted mt-4">No donors found. Please try a different search or check back later.</p>
              </div>
            ) : (
              donors.map((donor) => (
                <div key={donor.id} className="card flex flex-col transition" style={{ padding: '1.5rem', borderTop: '4px solid var(--primary-color)' }}>
                  <div className="flex justify-between items-center mb-4">
                    <h3 style={{ fontSize: '1.25rem', margin: 0 }}>{donor.name}</h3>
                    <span className="badge badge-red">{donor.blood_group}</span>
                  </div>
                  <div className="text-muted" style={{ fontSize: '0.9rem', flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div><strong style={{ color: 'var(--text-main)' }}>Age:</strong> {donor.age}</div>
                    <div><strong style={{ color: 'var(--text-main)' }}>Location:</strong> {donor.location}</div>
                    <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                      <strong style={{ color: 'var(--text-main)' }}>Contact:</strong> <a href={`tel:${donor.phone_number}`} style={{ color: 'var(--primary-color)', fontWeight: 600 }}>{donor.phone_number}</a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
      `}} />
    </div>
  );
}
