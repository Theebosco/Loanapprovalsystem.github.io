import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

export default function AdminPanel() {
    const [stats, setStats] = useState(null);
    const [loans, setLoans] = useState([]);
    const [customers, setCustomers] = useState([]);
    const [tab, setTab] = useState('dashboard');
    const [loading, setLoading] = useState(true);
    const [interestRate, setInterestRate] = useState('');
    const [rejectionReason, setRejectionReason] = useState('');
    const [selectedLoan, setSelectedLoan] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            if (!token) {
                navigate('/admin-login');
                return;
            }
            const headers = { Authorization: `Bearer ${token}` };

            const [statsRes, loansRes, customersRes] = await Promise.all([
                axios.get(`${API_URL}/admin/dashboard/stats`, { headers }),
                axios.get(`${API_URL}/admin/loan-applications`, { headers }),
                axios.get(`${API_URL}/admin/customers`, { headers })
            ]);

            setStats(statsRes.data);
            setLoans(loansRes.data || []);
            setCustomers(customersRes.data || []);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching admin data:', err);
            setLoading(false);
            localStorage.removeItem('adminToken');
            navigate('/admin-login');
        }
    };

    const handleApprove = async (loanId) => {
        if (!interestRate) {
            alert('Enter interest rate');
            return;
        }
        try {
            const token = localStorage.getItem('adminToken');
            await axios.put(
                `${API_URL}/admin/loan-applications/${loanId}/approve`,
                { interestRate: parseFloat(interestRate) },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('Loan approved!');
            setSelectedLoan(null);
            setInterestRate('');
            fetchAllData();
        } catch (err) {
            alert('Error approving loan: ' + (err.response?.data?.error || err.message));
        }
    };

    const handleReject = async (loanId) => {
        if (!rejectionReason) {
            alert('Enter rejection reason');
            return;
        }
        try {
            const token = localStorage.getItem('adminToken');
            await axios.put(
                `${API_URL}/admin/loan-applications/${loanId}/reject`,
                { rejectionReason },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            alert('Loan rejected!');
            setSelectedLoan(null);
            setRejectionReason('');
            fetchAllData();
        } catch (err) {
            alert('Error rejecting loan: ' + (err.response?.data?.error || err.message));
        }
    };

    const tabStyle = (isActive) => ({
        padding: '0.75rem 1.5rem',
        cursor: 'pointer',
        border: 'none',
        background: isActive ? 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)' : 'white',
        color: isActive ? 'white' : '#2c3e50',
        marginRight: '0.5rem',
        fontWeight: 700,
        fontSize: '0.95rem',
        borderRadius: '8px',
        boxShadow: isActive ? '0 4px 12px rgba(30, 136, 229, 0.3)' : 'none',
        border: isActive ? 'none' : '2px solid #e8ecf1',
        transition: 'all 0.3s ease'
    });

    return (
        <div style={{ minHeight: '100vh', background: '#f0f4f9', paddingBottom: '3rem' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '2rem' }}>
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '3rem' }}>
                        <p style={{ fontSize: '1.2rem', color: '#666' }}>Loading admin dashboard...</p>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <div>
                                <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#1a1a1a', margin: 0 }}>Admin Panel</h1>
                                <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.95rem' }}>Manage loan applications and customer accounts</p>
                            </div>
                            <button 
                                onClick={() => {
                                    localStorage.removeItem('adminToken');
                                    navigate('/admin-login');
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

                        {/* Tab Navigation */}
                        <div style={{ marginBottom: '2rem', display: 'flex', gap: '0.5rem', background: 'white', padding: '1rem', borderRadius: '12px', border: '1px solid #e8ecf1', boxShadow: '0 2px 8px rgba(0,0,0,0.05)', flexWrap: 'wrap' }}>
                            <button 
                                onClick={() => setTab('dashboard')} 
                                style={tabStyle(tab === 'dashboard')}
                                onMouseEnter={(e) => {
                                    if (tab !== 'dashboard') {
                                        e.target.style.background = '#f5f5f5';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (tab !== 'dashboard') {
                                        e.target.style.background = 'white';
                                    }
                                }}
                            >
                                📊 Dashboard
                            </button>
                            <button 
                                onClick={() => setTab('loans')} 
                                style={tabStyle(tab === 'loans')}
                                onMouseEnter={(e) => {
                                    if (tab !== 'loans') {
                                        e.target.style.background = '#f5f5f5';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (tab !== 'loans') {
                                        e.target.style.background = 'white';
                                    }
                                }}
                            >
                                💰 Loans
                            </button>
                            <button 
                                onClick={() => setTab('customers')} 
                                style={tabStyle(tab === 'customers')}
                                onMouseEnter={(e) => {
                                    if (tab !== 'customers') {
                                        e.target.style.background = '#f5f5f5';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (tab !== 'customers') {
                                        e.target.style.background = 'white';
                                    }
                                }}
                            >
                                👥 Customers
                            </button>
                        </div>

                        {/* Dashboard Tab */}
                        {tab === 'dashboard' && stats && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
                                {[
                                    { label: 'Total Customers', value: stats.totalCustomers, icon: '👥', color: '#1e88e5' },
                                    { label: 'Total Applications', value: stats.totalApplications, icon: '📝', color: '#43a047' },
                                    { label: 'Approved', value: stats.approvedLoans, icon: '✓', color: '#388e3c' },
                                    { label: 'Pending', value: stats.pendingApplications, icon: '⏳', color: '#fbc02d' }
                                ].map((stat, i) => (
                                    <div key={i} style={{
                                        background: 'white',
                                        padding: '2rem',
                                        borderRadius: '12px',
                                        border: `3px solid ${stat.color}`,
                                        boxShadow: `0 4px 12px rgba(0,0,0,0.05)`,
                                        textAlign: 'center'
                                    }}>
                                        <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                                        <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{stat.label}</p>
                                        <p style={{ fontSize: '2rem', fontWeight: 700, color: stat.color, margin: 0 }}>{stat.value}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Loans Tab */}
                        {tab === 'loans' && (
                            <div>
                                <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e8ecf1', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                                    <div style={{ overflowX: 'auto' }}>
                                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                            <thead>
                                                <tr style={{ background: '#f5f5f5', borderBottom: '2px solid #e8ecf1' }}>
                                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Customer</th>
                                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Amount</th>
                                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Score</th>
                                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Status</th>
                                                    <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Action</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {loans.filter(l => l.status === 'applied' || l.status === 'under-review').map((loan) => (
                                                    <tr key={loan._id} style={{ borderBottom: '1px solid #e8ecf1', transition: 'background 0.2s' }}
                                                        onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                                                        onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                                                        <td style={{ padding: '1rem' }}><strong>{loan.customerId?.fullName || 'N/A'}</strong></td>
                                                        <td style={{ padding: '1rem' }}>KES {loan.loanAmount.toLocaleString()}</td>
                                                        <td style={{ padding: '1rem' }}>{loan.aiApprovalScore || loan.aiScore || 'N/A'}</td>
                                                        <td style={{ padding: '1rem' }}>
                                                            <span style={{
                                                                padding: '0.4rem 0.8rem',
                                                                borderRadius: '20px',
                                                                fontSize: '0.85rem',
                                                                fontWeight: 600,
                                                                background: loan.status === 'approved' ? '#c8e6c9' : loan.status === 'rejected' ? '#ffcdd2' : '#bbdefb',
                                                                color: loan.status === 'approved' ? '#2e7d32' : loan.status === 'rejected' ? '#c62828' : '#1565c0'
                                                            }}>
                                                                {loan.status.toUpperCase()}
                                                            </span>
                                                        </td>
                                                        <td style={{ padding: '1rem' }}>
                                                            <button 
                                                                onClick={() => setSelectedLoan(loan)}
                                                                style={{
                                                                    padding: '0.5rem 1rem',
                                                                    background: '#1e88e5',
                                                                    color: 'white',
                                                                    border: 'none',
                                                                    borderRadius: '6px',
                                                                    cursor: 'pointer',
                                                                    fontWeight: 600
                                                                }}
                                                            >
                                                                Review
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Loan Review Panel */}
                                {selectedLoan && (
                                    <div style={{
                                        marginTop: '2rem',
                                        background: 'white',
                                        padding: '2rem',
                                        borderRadius: '12px',
                                        border: '1px solid #e8ecf1',
                                        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                                    }}>
                                        <h2>Review Application: {selectedLoan.customerId?.fullName}</h2>
                                        
                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
                                            <div>
                                                <h3>Applicant Details</h3>
                                                <p><strong>Name:</strong> {selectedLoan.customerId?.fullName}</p>
                                                <p><strong>Email:</strong> {selectedLoan.customerId?.email}</p>
                                                <p><strong>Phone:</strong> {selectedLoan.customerId?.phone}</p>
                                                <p><strong>National ID:</strong> {selectedLoan.nationalId}</p>
                                                <p><strong>KRA PIN:</strong> {selectedLoan.kraPIN}</p>
                                            </div>
                                            <div>
                                                <h3>Loan Details</h3>
                                                <p><strong>Amount:</strong> KES {selectedLoan.loanAmount.toLocaleString()}</p>
                                                <p><strong>Purpose:</strong> {selectedLoan.loanPurpose}</p>
                                                <p><strong>Selected Bank:</strong> {selectedLoan.selectedBank}</p>
                                                <p><strong>AI Score:</strong> {selectedLoan.aiApprovalScore || 'N/A'}</p>
                                                <p><strong>Status:</strong> {selectedLoan.status.toUpperCase()}</p>
                                            </div>
                                        </div>

                                        <div style={{ background: '#f5f5f5', padding: '1.5rem', borderRadius: '8px', marginBottom: '2rem' }}>
                                            <h3 style={{ marginTop: 0 }}>Documents Submitted</h3>
                                            <p><strong>M-Pesa Statement:</strong> {selectedLoan.mpesaStatement ? '✓ Uploaded' : '✗ Missing'}</p>
                                            <p><strong>Bank Statements:</strong> {selectedLoan.bankStatements ? '✓ Uploaded' : '✗ Missing'}</p>
                                            <p><strong>Payslips (3 months):</strong> {selectedLoan.payslips ? '✓ Uploaded' : '✗ Missing'}</p>
                                        </div>

                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            {selectedLoan.status === 'under-review' && (
                                                <>
                                                    <div style={{ flex: 1 }}>
                                                        <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.5rem' }}>Interest Rate (%)</label>
                                                        <input 
                                                            type="number" 
                                                            placeholder="e.g., 12.5"
                                                            value={interestRate}
                                                            onChange={(e) => setInterestRate(e.target.value)}
                                                            style={{
                                                                width: '100%',
                                                                padding: '0.75rem',
                                                                border: '1px solid #e0e0e0',
                                                                borderRadius: '6px',
                                                                fontSize: '1rem'
                                                            }}
                                                        />
                                                        <button 
                                                            onClick={() => handleApprove(selectedLoan._id)}
                                                            style={{
                                                                marginTop: '0.5rem',
                                                                width: '100%',
                                                                padding: '0.75rem',
                                                                background: '#4caf50',
                                                                color: 'white',
                                                                border: 'none',
                                                                borderRadius: '6px',
                                                                fontWeight: 700,
                                                                cursor: 'pointer'
                                                            }}
                                                        >
                                                            Approve
                                                        </button>
                                                    </div>
                                                    <div style={{ flex: 1 }}>
                                                        <label style={{ display: 'block', fontWeight: 700, marginBottom: '0.5rem' }}>Rejection Reason</label>
                                                        <textarea 
                                                            placeholder="Reason for rejection..."
                                                            value={rejectionReason}
                                                            onChange={(e) => setRejectionReason(e.target.value)}
                                                            style={{
                                                                width: '100%',
                                                                padding: '0.75rem',
                                                                border: '1px solid #e0e0e0',
                                                                borderRadius: '6px',
                                                                fontSize: '1rem',
                                                                minHeight: '80px',
                                                                fontFamily: 'inherit'
                                                            }}
                                                        />
                                                        <button 
                                                            onClick={() => handleReject(selectedLoan._id)}
                                                            style={{
                                                                marginTop: '0.5rem',
                                                                width: '100%',
                                                                padding: '0.75rem',
                                                                background: '#d32f2f',
                                                                color: 'white',
                                                                border: 'none',
                                                                borderRadius: '6px',
                                                                fontWeight: 700,
                                                                cursor: 'pointer'
                                                            }}
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                </>
                                            )}
                                            <button 
                                                onClick={() => setSelectedLoan(null)}
                                                style={{
                                                    padding: '0.75rem 1.5rem',
                                                    background: 'white',
                                                    color: '#666',
                                                    border: '1px solid #e0e0e0',
                                                    borderRadius: '6px',
                                                    fontWeight: 700,
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                Close
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Customers Tab */}
                        {tab === 'customers' && (
                            <div style={{ background: 'white', borderRadius: '12px', border: '1px solid #e8ecf1', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                        <thead>
                                            <tr style={{ background: '#f5f5f5', borderBottom: '2px solid #e8ecf1' }}>
                                                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Name</th>
                                                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Email</th>
                                                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Phone</th>
                                                <th style={{ padding: '1rem', textAlign: 'left', fontWeight: 700, color: '#2c3e50' }}>Account Balance</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {customers.map((customer) => (
                                                <tr key={customer._id} style={{ borderBottom: '1px solid #e8ecf1', transition: 'background 0.2s' }}
                                                    onMouseEnter={(e) => e.currentTarget.style.background = '#f9f9f9'}
                                                    onMouseLeave={(e) => e.currentTarget.style.background = 'white'}>
                                                    <td style={{ padding: '1rem' }}><strong>{customer.fullName}</strong></td>
                                                    <td style={{ padding: '1rem' }}>{customer.email}</td>
                                                    <td style={{ padding: '1rem' }}>{customer.phone}</td>
                                                    <td style={{ padding: '1rem' }}>KES {(customer.accountBalance || 0).toLocaleString()}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
