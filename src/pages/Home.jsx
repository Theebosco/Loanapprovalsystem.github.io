import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <div style={{ minHeight: '100vh', background: '#f0f4f9' }}>
            {/* Top Navigation */}
            <div style={{ 
                background: 'white', 
                padding: '1.5rem 0', 
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                borderBottom: '1px solid #e8ecf1'
            }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: 700 }}>
                        <span style={{ background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>💰 Loan Portal</span>
                    </h1>
                    <div style={{ gap: '1rem', display: 'flex' }}>
                        <Link to="/login" style={{ 
                            padding: '0.65rem 1.5rem', 
                            color: '#1e88e5', 
                            textDecoration: 'none', 
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            border: '2px solid #1e88e5',
                            borderRadius: '8px',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = '#f0f7ff';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = 'transparent';
                        }}>Sign In</Link>
                        <Link to="/register" style={{ 
                            padding: '0.65rem 1.5rem', 
                            background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                            color: 'white', 
                            textDecoration: 'none', 
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            borderRadius: '8px',
                            boxShadow: '0 4px 15px rgba(30, 136, 229, 0.3)',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 6px 20px rgba(30, 136, 229, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 4px 15px rgba(30, 136, 229, 0.3)';
                        }}>Get Started</Link>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <div style={{ 
                maxWidth: '1280px', 
                margin: '0 auto', 
                padding: '5rem 2rem 4rem',
                textAlign: 'center'
            }}>
                <h1 style={{ 
                    fontSize: '3.5rem',
                    fontWeight: 800,
                    marginBottom: '1.5rem',
                    color: '#1a1a1a',
                    lineHeight: '1.2'
                }}>Get Your Loan Approved In Minutes</h1>
                <p style={{ 
                    fontSize: '1.25rem', 
                    color: '#555',
                    marginBottom: '2rem',
                    lineHeight: '1.6',
                    maxWidth: '700px',
                    margin: '0 auto 2rem'
                }}>Fast, secure, and transparent loan approval powered by advanced AI technology. Complete verification and instant decisions.</p>
            </div>

            {/* Features Section */}
            <div style={{ 
                maxWidth: '1280px', 
                margin: '0 auto', 
                padding: '3rem 2rem',
            }}>
                <h2 style={{ 
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    marginBottom: '3rem',
                    color: '#1a1a1a'
                }}>Why Choose Us</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {[
                        { icon: '⚡', title: 'Fast Approval', desc: 'Get approved in minutes with our AI-powered system' },
                        { icon: '📊', title: 'Competitive Rates', desc: 'Transparent interest rates based on your profile' },
                        { icon: '🔒', title: 'Secure & Private', desc: 'Bank-level encryption protects your information' },
                        { icon: '✅', title: 'Full Transparency', desc: 'Clear terms and no hidden fees' },
                        { icon: '🎯', title: 'Flexible Terms', desc: 'Customizable repayment options' },
                        { icon: '📱', title: 'Easy Process', desc: 'Simple verification and documentation' }
                    ].map((feature, i) => (
                        <div key={i} style={{
                            background: 'white',
                            padding: '2rem',
                            borderRadius: '12px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                            border: '1px solid #e8ecf1',
                            transition: 'all 0.3s ease',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-8px)';
                            e.currentTarget.style.boxShadow = '0 12px 30px rgba(30, 136, 229, 0.15)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
                        }}>
                            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{feature.icon}</div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1a1a1a' }}>{feature.title}</h3>
                            <p style={{ color: '#666', lineHeight: '1.6' }}>{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* How it Works */}
            <div style={{ 
                maxWidth: '1280px', 
                margin: '0 auto', 
                padding: '4rem 2rem'
            }}>
                <h2 style={{ 
                    fontSize: '2.2rem',
                    fontWeight: 700,
                    textAlign: 'center',
                    marginBottom: '3rem',
                    color: '#1a1a1a'
                }}>How It Works</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem' }}>
                    {[
                        { num: '1', title: 'Register', desc: 'Create your account with email' },
                        { num: '2', title: 'Verify', desc: 'Complete verification with ID & documents' },
                        { num: '3', title: 'Apply', desc: 'Fill loan application details' },
                        { num: '4', title: 'Approved', desc: 'Receive instant AI decision' }
                    ].map((step, i) => (
                        <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
                            <div style={{
                                width: '60px',
                                height: '60px',
                                background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '1.75rem',
                                fontWeight: 800,
                                color: 'white',
                                margin: '0 auto 1.5rem',
                                boxShadow: '0 4px 15px rgba(30, 136, 229, 0.3)'
                            }}>{step.num}</div>
                            <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1a1a1a' }}>{step.title}</h4>
                            <p style={{ color: '#666', fontSize: '0.95rem' }}>{step.desc}</p>
                            {i < 3 && <div style={{ 
                                position: 'absolute', 
                                right: '-1rem', 
                                top: '30px',
                                fontSize: '1.5rem',
                                color: '#ddd'
                            }}>→</div>}
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA Section */}
            <div style={{
                background: 'linear-gradient(135deg, #1e88e5 0%, #1565c0 100%)',
                padding: '3rem 2rem',
                marginTop: '2rem',
                textAlign: 'center',
                color: 'white'
            }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1rem' }}>Ready to Get Your Loan?</h2>
                    <p style={{ fontSize: '1.05rem', marginBottom: '2rem', opacity: 0.95 }}>Join thousands of satisfied customers who got their loans approved</p>
                    <Link to="/register" style={{
                        display: 'inline-block',
                        padding: '0.75rem 2rem',
                        background: 'white',
                        color: '#1e88e5',
                        textDecoration: 'none',
                        fontWeight: 700,
                        fontSize: '1rem',
                        borderRadius: '8px',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.05)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                    }}>Get Started Now</Link>
                </div>
            </div>

            {/* Footer */}
            <div style={{
                background: 'white',
                padding: '2rem',
                textAlign: 'center',
                color: '#666',
                borderTop: '1px solid #e8ecf1',
                fontSize: '0.95rem'
            }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
                    <p>&copy; 2024 Loan Eligibility Portal. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
}
