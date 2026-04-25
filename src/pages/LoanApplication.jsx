import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

export default function LoanApplication() {
    const [form, setForm] = useState({
        // Verification fields
        nationalId: '',
        kraPIN: '',
        phoneNumber: '',
        // Document uploads
        mpesaStatement: null,
        bankStatements: null,
        payslips: null,
        // Loan details
        loanAmount: 10000,
        loanPurpose: 'personal',
        creditScore: 700,
        annualIncome: 50000,
        debtToIncomeRatio: 0.35,
        employmentYears: 3,
        // Bank selection
        selectedBank: ''
    });
    const [eligibility, setEligibility] = useState({ eligible: false, score: 0, reasons: [] });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [validationErrors, setValidationErrors] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setEligibility(computeEligibility(form));
    }, [form]);

    const computeEligibility = ({ creditScore, annualIncome, debtToIncomeRatio, employmentYears }) => {
        const reasons = [];
        const normalizedCredit = Math.min(Math.max((creditScore - 300) / 550, 0), 1);
        const normalizedIncome = Math.min(annualIncome / 100000, 1);
        const normalizedDti = Math.max(0, 1 - debtToIncomeRatio);
        const normalizedEmployment = Math.min(employmentYears / 10, 1);
        const score = Math.round((normalizedCredit * 40) + (normalizedIncome * 30) + (normalizedDti * 20) + (normalizedEmployment * 10));

        if (creditScore < 650) reasons.push('Credit score should be at least 650');
        if (annualIncome < 18000) reasons.push('Annual income should be at least KES 18,000');
        if (debtToIncomeRatio > 0.45) reasons.push('Debt-to-income ratio should be 45% or lower');
        if (employmentYears < 1) reasons.push('Employment history should be at least 1 year');

        return {
            eligible: reasons.length === 0,
            score,
            reasons
        };
    };

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        
        if (type === 'file') {
            setForm({
                ...form,
                [name]: files[0] || null
            });
            setValidationErrors(validationErrors.filter(err => !err.includes(name)));
        } else {
            setForm({
                ...form,
                [name]: name === 'loanAmount' || name === 'employmentYears'
                    ? parseInt(value)
                    : name === 'creditScore' || name === 'annualIncome' || name === 'debtToIncomeRatio'
                        ? parseFloat(value)
                        : value
            });
        }
    };

    const validateForm = () => {
        const errors = [];
        
        // Check verification fields
        if (!form.nationalId || form.nationalId.trim() === '') {
            errors.push('National ID is required');
        }
        if (!form.kraPIN || form.kraPIN.trim() === '') {
            errors.push('KRA PIN is required');
        }
        if (!form.phoneNumber || form.phoneNumber.trim() === '') {
            errors.push('Mobile phone number is required');
        }
        
        // Check document uploads
        if (!form.mpesaStatement) {
            errors.push('M-Pesa statement upload is required');
        }
        if (!form.bankStatements) {
            errors.push('Bank statements upload is required');
        }
        if (!form.payslips) {
            errors.push('Payslips (last 3 months) upload is required');
        }
        
        // Check bank selection
        if (!form.selectedBank || form.selectedBank.trim() === '') {
            errors.push('Please select a preferred bank');
        }
        
        return errors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setValidationErrors([]);
        
        // Validate required fields
        const errors = validateForm();
        if (errors.length > 0) {
            setValidationErrors(errors);
            alert(`Cannot submit application. Missing required information:\n\n${errors.join('\n')}`);
            return;
        }

        setLoading(true);

        if (!eligibility.eligible) {
            alert(`You are currently not eligible to apply: ${eligibility.reasons.join(', ')}`);
            setLoading(false);
            return;
        }

        try {
            const token = localStorage.getItem('token');
            
            // Create FormData to handle file uploads
            const formData = new FormData();
            formData.append('nationalId', form.nationalId);
            formData.append('kraPIN', form.kraPIN);
            formData.append('phoneNumber', form.phoneNumber);
            formData.append('mpesaStatement', form.mpesaStatement);
            formData.append('bankStatements', form.bankStatements);
            formData.append('payslips', form.payslips);
            formData.append('loanAmount', form.loanAmount);
            formData.append('loanPurpose', form.loanPurpose);
            formData.append('creditScore', form.creditScore);
            formData.append('annualIncome', form.annualIncome);
            formData.append('debtToIncomeRatio', form.debtToIncomeRatio);
            formData.append('employmentYears', form.employmentYears);
            formData.append('selectedBank', form.selectedBank);
            
            const response = await axios.post(
                `${API_URL}/customer/apply-loan`,
                formData,
                { 
                    headers: { 
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'multipart/form-data'
                    } 
                }
            );
            setResult(response.data);
            setLoading(false);
        } catch (err) {
            const errorMsg = err.response?.data?.error || err.message || 'Error submitting application';
            alert(errorMsg);
            setLoading(false);
        }
    };

    if (result) {
        const score = result.aiApprovalScore ?? result.aiScore ?? 0;
        return (
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
                <h1>Application Submitted</h1>
                <div style={{ background: '#f5f5f5', padding: '20px', marginBottom: '20px' }}>
                    <h2>AI Approval Score: {score}/100</h2>
                    <p><strong>Your Application Status:</strong> {result.loanApplication?.status || 'under-review'}</p>
                    <p>{score >= 70 ? '✓ Likely to be approved' : score >= 50 ? '⏳ Under review' : '✗ May need improvement'}</p>
                </div>
                <button 
                    onClick={() => navigate('/dashboard')}
                    style={{ padding: '12px 30px', background: '#0066cc', color: 'white', border: 'none', cursor: 'pointer', fontSize: '16px' }}
                >
                    Back to Dashboard
                </button>
            </div>
        );
    }

    return (
        <div style={{ minHeight: '100vh', background: '#f0f4f9', padding: '2rem 0' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto', padding: '0 1.5rem' }}>
                {/* Header */}
                <div style={{ marginBottom: '2rem', paddingBottom: '1.5rem', borderBottom: '2px solid #e8ecf1' }}>
                    <h1 style={{ fontSize: '2.2rem', fontWeight: 700, color: '#1a1a1a', margin: 0 }}>Apply for Loan</h1>
                    <p style={{ color: '#666', marginTop: '0.5rem', fontSize: '0.95rem' }}>Complete all sections to submit your application</p>
                </div>
                
            {validationErrors.length > 0 && (
                <div style={{ 
                    marginBottom: '2rem', 
                    padding: '1rem 1.5rem', 
                    borderRadius: '12px', 
                    background: '#ffebee', 
                    color: '#c62828', 
                    border: '2px solid #ef5350',
                    animation: 'slideIn 0.3s ease'
                }}>
                    <h3 style={{ marginTop: 0, fontSize: '1.1rem', fontWeight: 700 }}>⚠️ Missing Required Information</h3>
                    <ul style={{ marginBottom: 0, paddingLeft: '1.5rem' }}>
                        {validationErrors.map((error, index) => (
                            <li key={index} style={{ marginTop: '0.5rem', fontSize: '0.95rem' }}>{error}</li>
                        ))}
                    </ul>
                </div>
            )}
            
            <div style={{ 
                marginBottom: '2rem', 
                padding: '1.5rem', 
                borderRadius: '12px', 
                background: eligibility.eligible ? '#e8f5e9' : '#fff3e0', 
                color: eligibility.eligible ? '#2e7d32' : '#e65100',
                border: `2px solid ${eligibility.eligible ? '#66bb6a' : '#ffb74d'}`
            }}>
                <h2 style={{ marginTop: 0, fontSize: '1.1rem', fontWeight: 700 }}>✓ Eligibility Check</h2>
                <p style={{ marginBottom: '0.5rem' }}><strong>Current eligibility score:</strong> {eligibility.score}/100</p>
                <p style={{ marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                    {eligibility.eligible 
                        ? '✓ You meet the initial eligibility criteria and may proceed.' 
                        : '✗ Please adjust your application details to improve your profile.'}
                </p>
                {eligibility.reasons.length > 0 && (
                    <ul style={{ marginBottom: 0, paddingLeft: '1.5rem', fontSize: '0.9rem' }}>
                        {eligibility.reasons.map((reason, index) => (
                            <li key={index}>{reason}</li>
                        ))}
                    </ul>
                )}
            </div>

            <form onSubmit={handleSubmit}>
                {/* VERIFICATION SECTION */}
                <div style={{ 
                    marginBottom: '2rem', 
                    padding: '1.5rem', 
                    borderRadius: '12px', 
                    background: 'white',
                    border: '2px solid #1e88e5',
                    boxShadow: '0 4px 12px rgba(30, 136, 229, 0.1)'
                }}>
                    <h2 style={{ marginTop: 0, fontSize: '1.3rem', fontWeight: 700, color: '#1e88e5', marginBottom: '0.5rem' }}>✓ Verification Information</h2>
                    <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Required for compliance and identity verification</p>
                    
                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>National ID Number *</strong>
                        </label>
                        <input 
                            type="text"
                            name="nationalId"
                            value={form.nationalId}
                            onChange={handleChange}
                            placeholder="e.g., 12345678"
                            style={{ 
                                width: '100%', 
                                padding: '0.75rem 1rem', 
                                marginTop: '0.3rem', 
                                boxSizing: 'border-box',
                                border: `2px solid ${validationErrors.some(e => e.includes('National ID')) ? '#ff5252' : '#e0e0e0'}`,
                                borderRadius: '8px',
                                fontSize: '0.95rem',
                                transition: 'all 0.3s ease'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>KRA PIN (Tax Compliance) *</strong>
                        </label>
                        <input 
                            type="text"
                            name="kraPIN"
                            value={form.kraPIN}
                            onChange={handleChange}
                            placeholder="e.g., A123456789B"
                            style={{ 
                                width: '100%', 
                                padding: '0.75rem 1rem', 
                                marginTop: '0.3rem', 
                                boxSizing: 'border-box',
                                border: `2px solid ${validationErrors.some(e => e.includes('KRA PIN')) ? '#ff5252' : '#e0e0e0'}`,
                                borderRadius: '8px',
                                fontSize: '0.95rem',
                                transition: 'all 0.3s ease'
                            }}
                        />
                    </div>

                    <div style={{ marginBottom: '0' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Active Mobile Phone Number *</strong>
                        </label>
                        <input 
                            type="tel"
                            name="phoneNumber"
                            value={form.phoneNumber}
                            onChange={handleChange}
                            placeholder="e.g., 0712345678"
                            style={{ 
                                width: '100%', 
                                padding: '0.75rem 1rem', 
                                marginTop: '0.3rem', 
                                boxSizing: 'border-box',
                                border: `2px solid ${validationErrors.some(e => e.includes('Mobile phone')) ? '#ff5252' : '#e0e0e0'}`,
                                borderRadius: '8px',
                                fontSize: '0.95rem',
                                transition: 'all 0.3s ease'
                            }}
                        />
                    </div>
                </div>

                {/* DOCUMENT UPLOADS SECTION */}
                <div style={{ 
                    marginBottom: '2rem', 
                    padding: '1.5rem', 
                    borderRadius: '12px', 
                    background: 'white',
                    border: '2px solid #43a047',
                    boxShadow: '0 4px 12px rgba(67, 160, 71, 0.1)'
                }}>
                    <h2 style={{ marginTop: 0, fontSize: '1.3rem', fontWeight: 700, color: '#43a047', marginBottom: '0.5rem' }}>📄 Document Uploads</h2>
                    <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Required documents for financial verification</p>
                    
                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>M-Pesa Statements *</strong>
                        </label>
                        <input 
                            type="file"
                            name="mpesaStatement"
                            onChange={handleChange}
                            accept=".pdf,.doc,.docx,.jpg,.png"
                            style={{ 
                                width: '100%', 
                                padding: '0.75rem 1rem', 
                                marginTop: '0.3rem', 
                                boxSizing: 'border-box',
                                border: '2px solid #e0e0e0',
                                borderRadius: '8px',
                                fontSize: '0.95rem',
                                cursor: 'pointer'
                            }}
                        />
                        <p style={{ fontSize: '0.85rem', color: '#999', marginTop: '0.3rem', marginBottom: 0 }}>
                            {form.mpesaStatement ? `✓ ${form.mpesaStatement.name}` : 'PDF, DOC, or image file'}
                        </p>
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Bank Statements *</strong>
                        </label>
                        <input 
                            type="file"
                            name="bankStatements"
                            onChange={handleChange}
                            accept=".pdf,.doc,.docx,.jpg,.png"
                            style={{ 
                                width: '100%', 
                                padding: '0.75rem 1rem', 
                                marginTop: '0.3rem', 
                                boxSizing: 'border-box',
                                border: '2px solid #e0e0e0',
                                borderRadius: '8px',
                                fontSize: '0.95rem',
                                cursor: 'pointer'
                            }}
                        />
                        <p style={{ fontSize: '0.85rem', color: '#999', marginTop: '0.3rem', marginBottom: 0 }}>
                            {form.bankStatements ? `✓ ${form.bankStatements.name}` : 'PDF, DOC, or image file'}
                        </p>
                    </div>

                    <div style={{ marginBottom: '0' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Payslips (Last 3 Months) *</strong>
                        </label>
                        <input 
                            type="file"
                            name="payslips"
                            onChange={handleChange}
                            accept=".pdf,.doc,.docx,.jpg,.png"
                            style={{ 
                                width: '100%', 
                                padding: '0.75rem 1rem', 
                                marginTop: '0.3rem', 
                                boxSizing: 'border-box',
                                border: '2px solid #e0e0e0',
                                borderRadius: '8px',
                                fontSize: '0.95rem',
                                cursor: 'pointer'
                            }}
                        />
                        <p style={{ fontSize: '0.85rem', color: '#999', marginTop: '0.3rem', marginBottom: 0 }}>
                            {form.payslips ? `✓ ${form.payslips.name}` : 'PDF, DOC, or image file'}
                        </p>
                    </div>
                </div>

                {/* LOAN DETAILS SECTION */}
                <div style={{ 
                    marginBottom: '2rem', 
                    padding: '1.5rem', 
                    borderRadius: '12px', 
                    background: 'white',
                    border: '1px solid #e8ecf1',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                }}>
                    <h2 style={{ marginTop: 0, fontSize: '1.3rem', fontWeight: 700, color: '#1a1a1a', marginBottom: '1.5rem' }}>💼 Loan Details</h2>
                    
                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Loan Amount</strong>
                        </label>
                        <input 
                            type="number"
                            name="loanAmount"
                            value={form.loanAmount}
                            onChange={handleChange}
                            min="1000"
                            max="500000"
                            style={{ width: '100%', padding: '0.75rem 1rem', marginTop: '0.3rem', boxSizing: 'border-box', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '0.95rem' }}
                        />
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Loan Purpose</strong>
                        </label>
                        <select
                            name="loanPurpose"
                            value={form.loanPurpose}
                            onChange={handleChange}
                            style={{ width: '100%', padding: '0.75rem 1rem', marginTop: '0.3rem', boxSizing: 'border-box', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '0.95rem' }}
                        >
                            <option value="personal">Personal</option>
                            <option value="home">Home</option>
                            <option value="business">Business</option>
                            <option value="education">Education</option>
                            <option value="auto">Auto</option>
                            <option value="other">Other</option>
                        </select>
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Credit Score: {form.creditScore}</strong>
                        </label>
                        <input 
                            type="range"
                            name="creditScore"
                            value={form.creditScore}
                            onChange={handleChange}
                            min="300"
                            max="850"
                            style={{ width: '100%', marginTop: '0.5rem', cursor: 'pointer' }}
                        />
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Annual Income (KES)</strong>
                        </label>
                        <input 
                            type="number"
                            name="annualIncome"
                            value={form.annualIncome}
                            onChange={handleChange}
                            min="10000"
                            max="500000"
                            style={{ width: '100%', padding: '0.75rem 1rem', marginTop: '0.3rem', boxSizing: 'border-box', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '0.95rem' }}
                        />
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Debt-to-Income Ratio: {form.debtToIncomeRatio.toFixed(2)}</strong>
                        </label>
                        <input 
                            type="range"
                            name="debtToIncomeRatio"
                            value={form.debtToIncomeRatio}
                            onChange={handleChange}
                            min="0"
                            max="1"
                            step="0.01"
                            style={{ width: '100%', marginTop: '0.5rem', cursor: 'pointer' }}
                        />
                    </div>

                    <div style={{ marginBottom: '1.2rem' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Employment Years</strong>
                        </label>
                        <input 
                            type="number"
                            name="employmentYears"
                            value={form.employmentYears}
                            onChange={handleChange}
                            min="0"
                            max="60"
                            style={{ width: '100%', padding: '0.75rem 1rem', marginTop: '0.3rem', boxSizing: 'border-box', border: '2px solid #e0e0e0', borderRadius: '8px', fontSize: '0.95rem' }}
                        />
                    </div>

                    <div style={{ marginBottom: '0' }}>
                        <label style={{ display: 'block', fontWeight: 600, color: '#2c3e50', marginBottom: '0.5rem', fontSize: '0.95rem' }}>
                            <strong>Preferred Bank *</strong>
                        </label>
                        <select
                            name="selectedBank"
                            value={form.selectedBank}
                            onChange={handleChange}
                            style={{ 
                                width: '100%', 
                                padding: '0.75rem 1rem', 
                                marginTop: '0.3rem', 
                                boxSizing: 'border-box', 
                                border: `2px solid ${validationErrors.some(e => e.includes('bank')) ? '#ff5252' : '#e0e0e0'}`, 
                                borderRadius: '8px', 
                                fontSize: '0.95rem',
                                backgroundColor: 'white',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <option value="">-- Select a Bank --</option>
                            <option value="Bank A">Bank A</option>
                            <option value="Bank B">Bank B</option>
                            <option value="Bank C">Bank C</option>
                        </select>
                    </div>
                </div>

                <button 
                    type="submit"
                    disabled={loading}
                    style={{ 
                        width: '100%', 
                        padding: '0.85rem', 
                        background: loading ? '#ccc' : 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                        color: 'white', 
                        border: 'none', 
                        cursor: loading ? 'not-allowed' : 'pointer', 
                        fontSize: '1rem',
                        fontWeight: 700,
                        borderRadius: '8px',
                        boxShadow: loading ? 'none' : '0 4px 15px rgba(30, 136, 229, 0.3)',
                        transition: 'all 0.3s ease',
                        opacity: loading ? 0.7 : 1
                    }}
                    onMouseEnter={(e) => {
                        if (!loading) {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 6px 20px rgba(30, 136, 229, 0.4)';
                        }
                    }}
                    onMouseLeave={(e) => {
                        if (!loading) {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 4px 15px rgba(30, 136, 229, 0.3)';
                        }
                    }}
                >
                    {loading ? 'Processing...' : 'Submit Application'}
                </button>
            </form>
            </div>
        </div>
    );
}
