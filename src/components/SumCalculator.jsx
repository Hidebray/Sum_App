import React, { useState } from 'react';

const SumCalculator = () => {

  const [number1, setNumber1] = useState('');
  const [number2, setNumber2] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleCalculate = () => {
    setError('');
    setResult(null);

    if (number1.trim() === '' || number2.trim() === '') {
      setError('Please enter both numbers');
      return;
    }

    const num1 = parseFloat(number1);
    const num2 = parseFloat(number2);

    if (isNaN(num1) || isNaN(num2)) {
      setError('Please enter valid numbers');
      return;
    }

    const sum = num1 + num2;
    setResult(sum);
  };

  const handleNumber1Change = (e) => {
    setNumber1(e.target.value);
    if (error) setError('');
    if (result !== null) setResult(null);
  };

  const handleNumber2Change = (e) => {
    setNumber2(e.target.value);
    if (error) setError('');
    if (result !== null) setResult(null);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleCalculate();
    }
  };

  return (
    <div className="calculator-container">
      <div className="calculator-card">
        {/* Header */}
        <div className="header">
          <h1 className="title">🧮 Sum Calculator</h1>
          <p className="subtitle">Enter two numbers to calculate their sum</p>
        </div>

        {/* Input Section */}
        <div className="input-section">
          {/* Number 1 Input */}
          <div className="input-group">
            <label className="input-label">Number 1</label>
            <input
              type="text"
              value={number1}
              onChange={handleNumber1Change}
              onKeyPress={handleKeyPress}
              placeholder="Enter first number"
              className="input-field"
            />
          </div>

          {/* Number 2 Input */}
          <div className="input-group">
            <label className="input-label">Number 2</label>
            <input
              type="text"
              value={number2}
              onChange={handleNumber2Change}
              onKeyPress={handleKeyPress}
              placeholder="Enter second number"
              className="input-field"
            />
          </div>
        </div>

        {/* Calculate Button */}
        <button onClick={handleCalculate} className="calculate-btn">
          Calculate Sum
        </button>

        {/* Error Message Display */}
        {error && (
          <div className="error-box">
            <p className="error-text">⚠️ {error}</p>
          </div>
        )}

        {/* Result Display */}
        {result !== null && !error && (
          <div className="result-box">
            <p className="result-label">Result</p>
            <p className="result-value">{result}</p>
          </div>
        )}

        {/* Footer Info */}
        <div className="footer">
          <p>Press Enter to calculate • Supports decimals</p>
        </div>
      </div>
    </div>
  );
};

export default SumCalculator;