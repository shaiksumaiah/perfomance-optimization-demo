import { useState } from 'react';
import LightComponent from './components/LightComponent';
import HeavyComponent from './components/HeavyComponent';

function App() {
  const [showHeavy, setShowHeavy] = useState(false);

  return (
    <div style={{ padding: 20 }}>
      <h1>🚀 Performance Optimization Demo</h1>
      <LightComponent />
      <button onClick={() => setShowHeavy(!showHeavy)}>
        {showHeavy ? 'Hide' : 'Load'} Heavy Component
      </button>
      {showHeavy && <HeavyComponent />}
    </div>
  );
}

export default App;
