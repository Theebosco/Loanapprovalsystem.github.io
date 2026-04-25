import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

export default function Dashboard() {
    const [customer, setCustomer] = useState(null);
    const [loans, setLoans] = useState([]);
    const [providers] = useState([
        { name: 'Provider One', minScore: 60 },
        { name: 'Provider Two', minScore: 70 },
        { name: 'Provider Three', minScore: 80 }
    ]);
    const [selectedProvider, setSelectedProvider] = useState(null);
    const [eligibility, setEligibility] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }

        fetchData();
    }, [navigate]);

    const fetchData = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { Authorization: `Bearer ${token}` };
            
            const res = await axios.get(`${API_URL}/customer/profile`, { headers });
            setCustomer(res.data);

            const loansRes = await axios.get(`${API_URL}/customer/my-loans`, { headers });
            setLoans(loansRes.data || []);
        } catch {
            localStorage.removeItem('token');
            navigate('/login');
        }
    };

    if (!customer) return <div style={{ padding: '2rem', fontSize: '1.1rem' }}>Loading...</div>;

    return (
        <div style={{ minHeight: '100vh', background: '#f0f4f9', paddingBottom: '3rem' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <div>
                        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#1a1a1a', margin: 0 }}>Welcome, {customer.fullName}! 👋</h1>
                        <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.95rem' }}>Manage your loan applications here</p>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <button
                            onClick={() => navigate('/apply')}
                            style={{ 
                                padding: '0.65rem 1.5rem', 
                                background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                                color: 'white', 
                                border: 'none', 
                                cursor: 'pointer',
                                fontWeight: 700,
                                fontSize: '0.95rem',
                                borderRadius: '8px',
                                boxShadow: '0 4px 15px rgba(30, 136, 229, 0.3)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 6px 20px rgba(30, 136, 229, 0.4)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 4px 15px rgba(30, 136, 229, 0.3)';
                            }}
                        >
                            Apply for Loan
                        </button>
                        <button 
                            onClick={() => {
                                localStorage.removeItem('token');
                                navigate('/login');
                            }}
                            style={{ 
                                padding: '0.65rem 1.5rem', 
                                background: 'white', 
                                color: '#d32f2f',
                                border: '2px solid #d32f2f',
                                cursor: 'pointer',
                                fontWeight: 700,
                                fontSize: '0.95rem',
                                borderRadius: '8px',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.background = '#ffebee';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.background = 'white';
                            }}
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Bank Balances */}
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', color: '#1a1a1a' }}>💰 Bank Balances</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        {[
                            { bank: 'Bank A', balance: 1200.50 },
                            { bank: 'Bank B', balance: 5400.00 },
                            { bank: 'Bank C', balance: 320.75 }
                        ].map((b, i) => (
                            <div key={i} style={{ 
                                background: 'white', 
                                padding: '1.5rem', 
                                borderRadius: '12px',
                                textAlign: 'center',
                                border: '1px solid #e8ecf1',
                                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-4px)';
                                e.currentTarget.style.boxShadow = '0 8px 20px rgba(30, 136, 229, 0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
                            }}>
                                <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{b.bank}</p>
                                <p style={{ fontSize: '1.5rem', color: '#1e88e5', fontWeight: 700, margin: 0 }}>KES {b.balance.toLocaleString()}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CRB Status */}
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', color: '#1a1a1a' }}>📋 CRB Status</h2>
                    <div style={{ background: '#e8f5e9', padding: '1rem 1.5rem', borderRadius: '12px', color: '#388e3c', fontWeight: 700, border: '2px solid #66bb6a' }}>
                        ✓ Clear
                    </div>
                </div>

                {/* Loan Providers */}
                <div style={{ marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '1rem', color: '#1a1a1a' }}>🏦 Loan Providers</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                        {providers.map((provider, idx) => (
                            <div key={idx} style={{ 
                                background: 'white',
                                padding: '1.5rem', 
                                borderRadius: '12px',
                                textAlign: 'center', 
                                border: selectedProvider === provider.name ? '2px solid #1e88e5' : '1px solid #e8ecf1',
                                boxShadow: selectedProvider === provider.name ? '0 8px 25px rgba(30, 136, 229, 0.15)' : '0 4px 12px rgba(0,0,0,0.05)',
                                transition: 'all 0.3s ease'
                            }}>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '0.5rem' }}>{provider.name}</h3>
                                <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1rem' }}>Min Score: <strong>{provider.minScore}</strong></p>
                                <button onClick={() => {
                                    setSelectedProvider(provider.name);
                                    const aiScore = customer.aiScore || 75;
                                    setEligibility({
                                        provider: provider.name,
                                        eligible: aiScore >= provider.minScore,
                                        aiScore,
                                        minScore: provider.minScore
                                    });
                                }} style={{ 
                                    padding: '0.6rem 1.2rem', 
                                    background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                                    color: 'white', 
                                    border: 'none', 
                                    borderRadius: '8px', 
                                    cursor: 'pointer',
                                    fontWeight: 600,
                                    fontSize: '0.9rem',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.transform = 'translateY(-2px)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.transform = 'translateY(0)';
                                }}>
                                    Check Eligibility
                                </button>
                            </div>
                        ))}
                    </div>
                    {eligibility && (
                        <div style={{ 
                            marginTop: '1.5rem', 
                            background: eligibility.eligible ? '#e8f5e9' : '#ffebee',
                            padding: '1rem 1.5rem', 
                            borderRadius: '12px', 
                            color: eligibility.eligible ? '#388e3c' : '#c62828',
                            fontWeight: 700,
                            border: `2px solid ${eligibility.eligible ? '#66bb6a' : '#ef5350'}`
                        }}>
                            {eligibility.eligible 
                                ? `✓ Eligible for ${eligibility.provider} (Score: ${eligibility.aiScore})` 
                                : `✗ Not eligible for ${eligibility.provider} (Score: ${eligibility.aiScore}, Required: ${eligibility.minScore})`}
                        </div>
                    )}
                </div>

                {/* Your Applications */}
                <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e8ecf1', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                    <h2 style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: 0, marginBottom: '1rem', color: '#1a1a1a' }}>📝 Your Applications</h2>
                    {loans.length === 0 ? (
                        <p style={{ color: '#666', fontSize: '0.95rem' }}>No applications yet. Click "Apply for Loan" to start the process.</p>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ background: '#f5f5f5', borderBottom: '2px solid #e8ecf1' }}>
                                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Amount</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Status</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Score</th>
                                        <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {loans.map((loan) => (
                                        <tr key={loan._id} style={{ borderBottom: '1px solid #e8ecf1' }}>
                                            <td style={{ padding: '1rem' }}>
                                                <strong>KES {loan.loanAmount.toLocaleString()}</strong>
                                            </td>
                                            <td style={{ padding: '1rem' }}>
                                                <span style={{
                                                    display: 'inline-block',
                                                    padding: '0.4rem 0.8rem',
                                                    borderRadius: '6px',
                                                    fontSize: '0.85rem',
                                                    fontWeight: 600,
                                                    background: loan.status === 'approved' ? '#e8f5e9' : loan.status === 'rejected' ? '#ffebee' : '#e3f2fd',
                                                    color: loan.status === 'approved' ? '#2e7d32' : loan.status === 'rejected' ? '#c62828' : '#1565c0'
                                                }}>
                                                    {loan.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td style={{ padding: '1rem' }}>{loan.aiApprovalScore || loan.aiScore || 'N/A'}</td>
                                            <td style={{ padding: '1rem', color: '#666' }}>{new Date(loan.createdAt).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}