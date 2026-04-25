import React from 'react';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="logo">
                    <span className="logo-icon">🤖</span>
                    <span className="logo-text">Loan Eligibility Portal</span>
                </div>
                <div className="nav-links">
                    <a href="/" className="nav-link">Home</a>
                    <a href="/dashboard" className="nav-link">Dashboard</a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;