"use client";

import { useState } from 'react';

export default function RegisterDonor() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    blood_group: '',
    phone_number: '',
    location: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch('/api/donors', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          age: parseInt(formData.age, 10)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to register donor');
      }

      setSuccess(true);
      setFormData({ name: '', age: '', blood_group: '', phone_number: '', location: '' });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-12">
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 className="text-center" style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>Donor Registration</h1>
        <p className="text-muted text-center mb-8">Join the cause. Your information will be kept confidential and used solely for bridging lives during emergencies.</p>

        <div className="card">
          {success && (
            <div style={{ padding: '1rem', backgroundColor: '#dcfce7', color: '#15803d', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontWeight: 600 }}>
              ✅ Successfully registered as a blood donor. Thank you for your support!
            </div>
          )}
          
          {error && (
            <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontWeight: 600 }}>
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" className="form-control" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
            </div>

            <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="age">Age</label>
                <input type="number" id="age" name="age" className="form-control" value={formData.age} onChange={handleChange} required min="18" max="65" placeholder="25" />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="blood_group">Blood Group</label>
                <select id="blood_group" name="blood_group" className="form-select" value={formData.blood_group} onChange={handleChange} required>
                  <option value="" disabled>Select group</option>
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
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="phone_number">Phone Number</label>
              <input type="tel" id="phone_number" name="phone_number" className="form-control" value={formData.phone_number} onChange={handleChange} required placeholder="+1 (555) 123-4567" />
            </div>

            <div className="form-group mb-8">
              <label className="form-label" htmlFor="location">City / Location</label>
              <input type="text" id="location" name="location" className="form-control" value={formData.location} onChange={handleChange} required placeholder="New York, NY" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.125rem' }} disabled={loading}>
              {loading ? 'Submitting...' : 'Register as Donor'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
