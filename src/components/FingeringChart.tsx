import React from 'react';
import type { NoteFingering } from '../data/fluteFingeringData';
import './FingeringChart.css';

interface FingeringChartProps {
  fingering: NoteFingering;
  isActive?: boolean;
}

const FingeringChart: React.FC<FingeringChartProps> = ({ fingering, isActive = false }) => {
  const keyLabels = ['Thumb', 'Index', 'Middle', 'Ring', 'Pinky', 'Index', 'Middle', 'Ring', 'Pinky'];
  const handLabels = ['Left Hand', 'Right Hand'];
  
  return (
    <div className={`fingering-chart ${isActive ? 'active' : ''}`}>
      <div className="fingering-header">
        <h3>{fingering.note}{fingering.octave}</h3>
        <p className="fingering-description">{fingering.description}</p>
      </div>
      
      <div className="fingering-diagram">
        {/* Left Hand */}
        <div className="hand-section">
          <h4>{handLabels[0]}</h4>
          <div className="keys">
            {fingering.fingering.slice(0, 5).map((pressed, index) => (
              <div key={`left-${index}`} className="key-container">
                <div className={`key ${pressed ? 'pressed' : 'open'}`}>
                  <div className="key-circle" />
                </div>
                <span className="key-label">{keyLabels[index]}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right Hand */}
        <div className="hand-section">
          <h4>{handLabels[1]}</h4>
          <div className="keys">
            {fingering.fingering.slice(5, 9).map((pressed, index) => (
              <div key={`right-${index}`} className="key-container">
                <div className={`key ${pressed ? 'pressed' : 'open'}`}>
                  <div className="key-circle" />
                </div>
                <span className="key-label">{keyLabels[index + 5]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FingeringChart;
