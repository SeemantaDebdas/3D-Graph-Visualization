import React, { useRef } from 'react';
import Graph3D from './components/Graph3D';
import GraphControls from './components/GraphControls';
import { mockGraph } from './data/mockGraph';

function App() {
  const graphRef = useRef(null);

  const handleReset = () => {
    // We can dispatch a custom event or define reset logic. 
    // Reloading window is a quick hack, but usually we just set camera distance:
    window.location.reload();
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div className="title-container">
        <h1>Network Graph</h1>
        <p>Interactive 3D Visualization</p>
      </div>

      <GraphControls onReset={handleReset} />
      
      <Graph3D data={mockGraph} />
    </div>
  );
}

export default App;
