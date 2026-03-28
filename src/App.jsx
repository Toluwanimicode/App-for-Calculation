import React, { useState } from 'react';
import { evaluate } from 'mathjs'; // Import the safe evaluator
import './App.css';

function App() {
  const [value, setValue] = useState('');

  const handleCalculate = () => {
    try {
      // mathjs.evaluate safely parses the string and returns a number
      const result = evaluate(value);
      // We convert to String so we can keep appending numbers if needed
      setValue(String(result));
    } catch (err) {
      setValue("Error");
      // Optional: Clear error after 1.5 seconds
      setTimeout(() => setValue(""), 1500);
    }
  };

  // Define our button layout
  const buttons = [
    { label: "AC", type: "clear" },
    { label: "DE", type: "delete" },
    { label: ".",  type: "char" },
    { label: "/",  type: "char" },
    { label: "7",  type: "char" },
    { label: "8",  type: "char" },
    { label: "9",  type: "char" },
    { label: "*",  type: "char" },
    { label: "4",  type: "char" },
    { label: "5",  type: "char" },
    { label: "6",  type: "char" },
    { label: "+",  type: "char" },
    { label: "1",  type: "char" },
    { label: "2",  type: "char" },
    { label: "3",  type: "char" },
    { label: "-",  type: "char" },
    { label: "00", type: "char" },
    { label: "0",  type: "char" },
  ];

  const handleClick = (btn) => {
    if (btn.type === "clear") setValue("");
    else if (btn.type === "delete") setValue(value.slice(0, -1));
    else setValue(value + btn.label);
  };

  return (
    <>
    <div className="container">
      <div className="calculator">
        <div className="display">
          <input 
            type="text" 
            value={value} 
            readOnly 
            placeholder="0" 
          />
        </div>
        <div className="button-grid">
          {buttons.map((btn, index) => (
            <button 
              key={index} 
              onClick={() => handleClick(btn)}
              className={btn.type}
            >
              {btn.label}
            </button>
          ))}
          <button className="equal" onClick={handleCalculate}>=</button>
        </div>
      </div>
    </div>
    </>
  );
}

export default App;