import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/Dashboard.css';

const API_URL = 'http://localhost:5001/api';

export default function CustomerDashboard() {
    const [customer, setCustomer] = useState(null);
    const [loans, setLoans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    navigate('/login');
                    return;
                }

                const headers = { Authorization: `Bearer ${token}` };

                // Fetch customer profile
                const profileRes = await axios.get(`${API_URL}/customer/profile`, { headers });
                setCustomer(profileRes.data);

                // Fetch customer loans
                const loansRes = await axios.get(`${API_URL}/customer/my-loans`, { headers });
                setLoans(loansRes.data);
            } catch (err) {
                setError(err.response?.data?.error || 'Failed to load dashboard');
                if (err.response?.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    if (loading) return <div className="dashboard-container"><p>Loading...</p></div>;

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h1>Welcome, {customer?.fullName}!</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="dashboard-grid">
                <div className="dashboard-card">
                    <h2>Account Balance</h2>
                    <p className="balance-amount">${customer?.balance.toLocaleString()}</p>
                </div>

                <div className="dashboard-card">
                    <h2>Total Loan Applications</h2>
                    <p className="loan-count">{loans.length}</p>
                </div>

                <div className="dashboard-card">
                    <h2>Account Status</h2>
                    <p className={`status-${customer?.approvalStatus}`}>{customer?.approvalStatus}</p>
                </div>
            </div>

            <div className="apply-loan-section">
                <button onClick={() => navigate('/apply-loan')} className="apply-btn">
                    Apply for New Loan
                </button>
            </div>

            <div className="loans-section">
                <h2>Your Loan Applications</h2>
                {loans.length === 0 ? (
                    <p>You haven't applied for any loans yet.</p>
                ) : (
                    <div className="loans-list">
                        {loans.map((loan) => (
                            <div key={loan._id} className="loan-card">
                                <div className="loan-header">
                                    <span className={`status-badge status-${loan.status}`}>{loan.status.toUpperCase()}</span>
                                    <span className="loan-amount">${loan.loanAmount.toLocaleString()}</span>
                                </div>
                                <div className="loan-details">
                                    <p><strong>Purpose:</strong> {loan.loanPurpose}</p>
                                    <p><strong>Interest Rate:</strong> {loan.interestRate || 'N/A'}%</p>
                                    <p><strong>AI Score:</strong> {loan.aiApprovalScore}%</p>
                                    <p><strong>Applied:</strong> {new Date(loan.createdAt).toLocaleDateString()}</p>
                                    {loan.rejectionReason && (
                                        <p className="rejection-reason"><strong>Reason:</strong> {loan.rejectionReason}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
