'use client';
import Confetti from 'react-confetti-boom';

export default function ConfettiExplosion() {
  return (
    <div>
      <Confetti
        mode="fall"
        particleCount={50}
        shapeSize={70}
        colors={[
          '#ff577f',
          '#ff884b',
          '#ffcc00',
          '#aaff00',
          '#00ff66',
          '#00ffcc',
          '#00aaff',
          '#0066ff',
          '#4400ff',
          '#aa00ff',
          '#ff00cc',
          '#ff0066',
        ]}
      />
    </div>
  );
}
