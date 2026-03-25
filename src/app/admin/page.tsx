"use client";

import { useState, useEffect } from 'react';

type Donor = { id: string; name: string; age: number; blood_group: string; phone_number: string; location: string; };
type BloodRequest = { id: string; patient_name: string; blood_group: string; units_required: number; hospital_name: string; contact_number: string; status: string; created_at: string; };

export default function AdminDashboard() {
  const [donors, setDonors] = useState<Donor[]>([]);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    try {
      const [donorsRes, requestsRes] = await Promise.all([
        fetch('/api/donors'),
        fetch('/api/requests')
      ]);

      const donorsData = await donorsRes.json();
      const requestsData = await requestsRes.json();

      if (!donorsRes.ok) throw new Error(donorsData.error || 'Failed to fetch donors');
      if (!requestsRes.ok) throw new Error(requestsData.error || 'Failed to fetch requests');

      setDonors(donorsData.donors || []);
      setRequests(requestsData.requests || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/requests/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to update status');
      }

      // Update local state
      setRequests(current => current.map(req => req.id === id ? { ...req, status: newStatus } : req));
    } catch (err: any) {
      alert(err.message);
    }
  };

  const pendingCount = requests.filter(r => r.status === 'Pending').length;
  const approvedCount = requests.filter(r => r.status === 'Approved').length;

  return (
    <div className="container py-12">
      <h1 className="mb-8" style={{ fontSize: '2.5rem', color: 'var(--primary-color)' }}>Admin Dashboard</h1>

      {error ? (
        <div style={{ padding: '1rem', backgroundColor: '#fee2e2', color: '#b91c1c', borderRadius: 'var(--radius-md)' }}>
          {error}
        </div>
      ) : loading ? (
        <div className="text-center py-12">
          <p className="text-muted">Loading dashboard data...</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-6 mb-12">
            <div className="card text-center" style={{ borderTop: '4px solid var(--primary-color)' }}>
              <h2 className="text-muted mb-2" style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Donors</h2>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1 }}>{donors.length}</div>
            </div>
            
            <div className="card text-center" style={{ borderTop: '4px solid #ca8a04' }}>
              <h2 className="text-muted mb-2" style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Pending Requests</h2>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, color: '#a16207', lineHeight: 1 }}>{pendingCount}</div>
            </div>

            <div className="card text-center" style={{ borderTop: '4px solid #16a34a' }}>
              <h2 className="text-muted mb-2" style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Approved Requests</h2>
              <div style={{ fontSize: '3.5rem', fontWeight: 800, color: '#15803d', lineHeight: 1 }}>{approvedCount}</div>
            </div>
          </div>

          <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem' }}>Recent Blood Requests</h2>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-container" style={{ border: 'none', borderRadius: 0 }}>
              <table>
                <thead>
                  <tr>
                    <th>Patient Name</th>
                    <th>Blood Group</th>
                    <th>Units</th>
                    <th>Hospital</th>
                    <th>Contact</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center text-muted py-8">No requests found.</td>
                    </tr>
                  ) : (
                    requests.map(req => (
                      <tr key={req.id}>
                        <td style={{ fontWeight: 600 }}>{req.patient_name}</td>
                        <td><span className="badge badge-red">{req.blood_group}</span></td>
                        <td>{req.units_required}</td>
                        <td>{req.hospital_name}</td>
                        <td>{req.contact_number}</td>
                        <td>
                          <span className={`badge ${
                            req.status === 'Approved' ? 'badge-green' : 
                            req.status === 'Rejected' ? 'badge-gray' : 'badge-yellow'
                          }`}>
                            {req.status}
                          </span>
                        </td>
                        <td>
                          {req.status === 'Pending' && (
                            <div className="flex gap-2">
                              <button onClick={() => updateStatus(req.id, 'Approved')} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem', backgroundColor: '#dcfce7', color: '#16a34a' }}>Approve</button>
                              <button onClick={() => updateStatus(req.id, 'Rejected')} className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem', backgroundColor: '#f1f5f9', color: '#475569' }}>Reject</button>
                            </div>
                          )}
                          {req.status !== 'Pending' && (
                            <button onClick={() => updateStatus(req.id, 'Pending')} className="btn text-muted" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem', border: '1px solid #e2e8f0', background: 'transparent' }}>Reset</button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
