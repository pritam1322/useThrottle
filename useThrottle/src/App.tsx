import { useState } from 'react';
import './App.css'
import { useThrottle } from './hooks/useThrottle';

function App() {
  const [inputValue, setInputValue] = useState("");
  const throttledValue = useThrottle(inputValue, 2000);

  return (
    <div>
      <input value={inputValue} onChange={e => setInputValue(e.target.value)} />
      <p>Input: {inputValue}</p>
      <p>Throttled: {throttledValue}</p>
    </div>
  );
}


export default App
