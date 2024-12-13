'use client';
import { useEffect, useState } from 'react';
import ConfettiExplosion from './components/confetti';

function isTodayFriday(): boolean {
  const today = new Date();
  // In JavaScript, getDay() returns 0 for Sunday, 1 for Monday, ..., 5 for Friday
  return today.getDay() === 5;
}

export default function Fredag() {
  const [isFriday, setIsFriday] = useState<boolean | null>(null);

  useEffect(() => {
    setIsFriday(isTodayFriday());
  }, []);

  // const isFriday = isTodayFriday();
  let phrase = 'Det är inte fredag';
  if (isFriday) {
    phrase = 'Det är fredag mina bekanta';
  }

  if (isFriday === null) {
    return;
  }

  return (
    <div
      className="flex h-screen w-screen flex-col"
      style={{
        backgroundColor: isFriday ? '#86c0e6' : '#454545',
      }}
    >
      {isFriday && <ConfettiExplosion />}
      <div
        className="m-auto flex text-center align-middle font-sans text-7xl font-bold"
        style={{
          color: isFriday ? '#ffffff' : '#a2a9a2',
          textShadow: isFriday
            ? '2px 2px 0 black, -2px -2px 0 black, 2px -2px 0 black, -2px 2px black'
            : 'none',
        }}
      >
        {phrase.toUpperCase()}
      </div>
    </div>
  );
}
