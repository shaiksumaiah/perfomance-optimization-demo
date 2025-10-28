import { useEffect } from 'react';

function HeavyComponent() {
  // Simulate heavy work
  useEffect(() => {
    const start = performance.now();
    while (performance.now() - start < 2000) {} // blocks 2 seconds
  }, []);

  return <p>⚙️ Heavy component loaded!</p>;
}

export default HeavyComponent;
