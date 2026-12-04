import type { CSSProperties } from 'react';

const orbits = [
  [22, -31, 0.99, 31],
  [63, 27, 0.94, 24],
  [-53, 48, 0.88, 38],
  [8, 76, 0.81, 29],
];

export function OrbitalScene() {
  return (
    <div className="orbital-scene" aria-hidden="true">
      <div className="orbital-space">
        <div className="orbital-grid" />
        {orbits.map(([x, y, size, duration], index) => (
          <div className="orbital-plane" key={index} style={{
            '--rx': `${x}deg`, '--ry': `${y}deg`, '--size': `${size * 100}%`,
            '--period': `${duration}s`, '--phase': `${index * -8}s`,
          } as CSSProperties}>
            <div className="orbital-track"><span /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
