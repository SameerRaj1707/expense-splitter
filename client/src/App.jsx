import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>Expense Splitter</h1>
        </header>
        <main>
          <Routes>
            {/* Routes will be added here */}
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
