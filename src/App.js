import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>React Docker Compose App</h1>
        <p>Chào mừng đến với ứng dụng React được containerized!</p>
        <div className="counter-section">
          <p>Bộ đếm: {count}</p>
          <button onClick={() => setCount(count + 1)}>
            Tăng
          </button>
          <button onClick={() => setCount(count - 1)}>
            Giảm
          </button>
          <button onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
        <div className="info-section">
          <h2>Thông tin môi trường:</h2>
          <p>Node Environment: {process.env.NODE_ENV}</p>
          <p>React Version: {React.version}</p>
        </div>
      </header>
    </div>
  );
}

export default App;