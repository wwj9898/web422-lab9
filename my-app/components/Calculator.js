import React, { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  
  const handleClick = (value) => {
    if (display === '0' && value !== '.') {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const handleClear = () => {
    setDisplay('0');
  };

  const handleCalculate = () => {
    try {
      const result = eval(display);
      setDisplay(result.toString());
    } catch (error) {
      setDisplay('Error');
    }
  };

  const buttonStyle = {
    padding: '20px',
    fontSize: '18px',
    cursor: 'pointer',
    backgroundColor: '#f0f0f0',
    border: '1px solid #ccc',
    borderRadius: '4px'
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #000', width: '300px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>My Calculator</h2>
      
      <input
        id="display"
        type="text"
        value={display}
        readOnly
        style={{
          width: '100%',
          height: '40px',
          textAlign: 'right',
          marginBottom: '20px',
          fontSize: '20px',
          padding: '5px'
        }}
      />

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: '10px'
      }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
          <button key={num} id={`btn-${num}`} onClick={() => handleClick(num.toString())} style={buttonStyle}>
            {num}
          </button>
        ))}

        <button id="btn-add" onClick={() => handleClick('+')} style={buttonStyle}>+</button>
        <button id="btn-sub" onClick={() => handleClick('-')} style={buttonStyle}>-</button>
        <button id="btn-mul" onClick={() => handleClick('*')} style={buttonStyle}>*</button>
        <button id="btn-div" onClick={() => handleClick('/')} style={buttonStyle}>/</button>

        <button id="btn-exp" onClick={() => handleClick('E')} style={{ ...buttonStyle, backgroundColor: '#e0f7fa' }}>
          E
        </button>

        <button id="btn-clear" onClick={handleClear} style={{ ...buttonStyle, backgroundColor: '#ffcdd2' }}>
          C
        </button>

        <button 
          id="btn-equals" 
          onClick={handleCalculate} 
          style={{ 
            ...buttonStyle, 
            gridColumn: 'span 2', 
            backgroundColor: '#c8e6c9' 
          }}
        >
          =
        </button>
      </div>
    </div>
  );
};

export default Calculator;