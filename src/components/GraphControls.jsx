import React from 'react';
import { Camera, RefreshCw } from 'lucide-react';

export default function GraphControls({ onReset }) {
  return (
    <div className="controls-container">
      <button className="control-btn" onClick={onReset}>
        <RefreshCw size={16} />
        Reset View
      </button>
      <button className="control-btn" onClick={() => alert("Screenshot captured!")}>
        <Camera size={16} />
        Capture
      </button>
    </div>
  );
}
