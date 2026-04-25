import React, { useState } from 'react';
import { predictLoan } from '../services/api';
import ResultCard from './ResultCard';

const LoanForm = () => {
    const [formData, setFormData] = useState({
        creditScore: 700,
        annualIncome: 60000,
        dtiRatio: 0.35,
        employmentYears: 3
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'creditScore' || name === 'annualIncome' 
                ? parseInt(value) 
                : parseFloat(value)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        
        try {
            const prediction = await predictLoan(formData);
            setResult(prediction);
        } catch (error) {
            alert('Error: Could not get prediction. Make sure backend is running.');
        }
        
        setLoading(false);
    };

    return (
        <div className="loan-form-container">
            <form onSubmit={handleSubmit} className="loan-form">
                <div className="form-group">
                    <label>Credit Score (300-850)</label>
                    <input
                        type="range"
                        name="creditScore"
                        min="300"
                        max="850"
                        value={formData.creditScore}
                        onChange={handleChange}
                        className="slider"
                    />
                    <div className="range-value">{formData.creditScore}</div>
                    <div className="range-labels">
                        <span>Poor</span>
                        <span>Fair</span>
                        <span>Good</span>
                        <span>Excellent</span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Annual Income ($)</label>
                    <input
                        type="number"
                        name="annualIncome"
                        value={formData.annualIncome}
                        onChange={handleChange}
                        min="0"
                        step="1000"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Debt-to-Income Ratio (0.0 - 1.0)</label>
                    <input
                        type="range"
                        name="dtiRatio"
                        min="0"
                        max="1"
                        step="0.01"
                        value={formData.dtiRatio}
                        onChange={handleChange}
                        className="slider"
                    />
                    <div className="range-value">{(formData.dtiRatio * 100).toFixed(0)}%</div>
                    <div className="range-labels">
                        <span>Excellent</span>
                        <span>Good</span>
                        <span>Fair</span>
                        <span>Poor</span>
                    </div>
                </div>

                <div className="form-group">
                    <label>Employment Years</label>
                    <input
                        type="range"
                        name="employmentYears"
                        min="0"
                        max="20"
                        step="0.5"
                        value={formData.employmentYears}
                        onChange={handleChange}
                        className="slider"
                    />
                    <div className="range-value">{formData.employmentYears} years</div>
                </div>

                <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? '🤔 Analyzing...' : '🔍 Check Approval'}
                </button>
            </form>

            {result && <ResultCard result={result} />}
        </div>
    );
};

export default LoanForm;