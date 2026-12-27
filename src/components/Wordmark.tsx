import React from 'react';

export const Wordmark: React.FC<{ size?: string; light?: boolean }> = ({ size = '1.6rem', light = false }) => {
  if (light) {
    return (
      <span className="wordmark" style={{ fontSize: size }} aria-label="Grublin">
        <span style={{ color: '#A3D94E' }}>g</span>
        <span style={{ color: '#E3D34C' }}>r</span>
        <span style={{ color: '#FF6B9E' }}>u</span>
        <span style={{ color: '#FF8D4D' }}>b</span>
        <span style={{ color: '#A3D94E' }}>l</span>
        <span style={{ color: '#FCD178' }}>i</span>
        <span style={{ color: '#FF6B9E' }}>n</span>
      </span>
    );
  }
  return (
    <span className="wordmark" style={{ fontSize: size }} aria-label="Grublin">
      <span className="wm-g">g</span>
      <span className="wm-r">r</span>
      <span className="wm-u">u</span>
      <span className="wm-b">b</span>
      <span className="wm-l">l</span>
      <span className="wm-i">i</span>
      <span className="wm-n">n</span>
    </span>
  );
};
