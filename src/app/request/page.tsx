"use client";

import { useState } from 'react';

export default function RequestBlood() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    patient_name: '',
    blood_group: '',
    units_required: '',
    hospital_name: '',
    contact_number: ''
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
      const response = await fetch('/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          units_required: parseInt(formData.units_required, 10)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit request');
      }

      setSuccess(true);
      setFormData({ patient_name: '', blood_group: '', units_required: '', hospital_name: '', contact_number: '' });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-12">
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 className="text-center" style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>Request Blood</h1>
        <p className="text-muted text-center mb-8">Submit a formal request for blood. Our administrators will review and connect you with matching donors.</p>

        <div className="card">
          {success && (
            <div style={{ padding: '1rem', backgroundColor: '#dcfce7', color: '#15803d', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontWeight: 600 }}>
              ✅ Blood request submitted successfully. We will review and process your request shortly.
            </div>
          )}
          
          {error && (
            <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontWeight: 600 }}>
              ❌ {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="patient_name">Patient Name</label>
              <input type="text" id="patient_name" name="patient_name" className="form-control" value={formData.patient_name} onChange={handleChange} required placeholder="Jane Doe" />
            </div>

            <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="blood_group">Blood Group Needed</label>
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

              <div className="form-group">
                <label className="form-label" htmlFor="units_required">Units Required</label>
                <input type="number" id="units_required" name="units_required" className="form-control" value={formData.units_required} onChange={handleChange} required min="1" max="20" placeholder="e.g. 2" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="hospital_name">Hospital Name & Address</label>
              <input type="text" id="hospital_name" name="hospital_name" className="form-control" value={formData.hospital_name} onChange={handleChange} required placeholder="City General Hospital" />
            </div>

            <div className="form-group mb-8">
              <label className="form-label" htmlFor="contact_number">Primary Contact Number</label>
              <input type="tel" id="contact_number" name="contact_number" className="form-control" value={formData.contact_number} onChange={handleChange} required placeholder="+1 (555) 000-1111" />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', fontSize: '1.125rem' }} disabled={loading}>
              {loading ? 'Submitting Request...' : 'Submit Blood Request'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
