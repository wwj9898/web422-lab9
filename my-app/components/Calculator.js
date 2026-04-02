import { useState } from 'react';

const Calculator = () => {
  const [display, setDisplay] = useState('');

  const handleClick = (value) => setDisplay((prev) => prev + value);
  const clearDisplay = () => setDisplay('');
  const calculateResult = () => {
    try {
      const result = eval(display);
      setDisplay(result.toString());
    } catch (error) {
      setDisplay('Error');
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #000', width: '250px', margin: '0 auto' }}>
      <input 
        id="display" 
        type="text" 
        value={display || '0'} 
        readOnly 
        style={{ width: '100%', marginBottom: '10px', textAlign: 'right', fontSize: '20px' }}
      />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '5px' }}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
          <button key={num} id={`btn-${num}`} onClick={() => handleClick(num.toString())} style={{ padding: '10px' }}>
            {num}
          </button>
        ))}
        
        <button id="btn-add" onClick={() => handleClick('+')}>+</button>
        <button id="btn-sub" onClick={() => handleClick('-')}>-</button>
        <button id="btn-mul" onClick={() => handleClick('*')}>*</button>
        <button id="btn-div" onClick={() => handleClick('/')}>/</button>
        <button id="btn-clear" onClick={clearDisplay} style={{ gridColumn: 'span 2' }}>C</button>
        <button id="btn-equals" onClick={calculateResult} style={{ gridColumn: 'span 2' }}>=</button>
      </div>
    </div>
  );
};

export default Calculator;