import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Dashboard from './components/Dashboard';

function App() {
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);

  return (
    <div className="app-container">
      {isDashboardOpen ? (
        <Dashboard onBack={() => setIsDashboardOpen(false)} />
      ) : (
        <LandingPage onStart={() => setIsDashboardOpen(true)} />
      )}
    </div>
  );
}

export default App;
