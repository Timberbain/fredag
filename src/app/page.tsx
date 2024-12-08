import Image from 'next/image';
import ConfettiExplosion from './components/confetti';

function isTodayFriday(): boolean {
  const today = new Date();
  // In JavaScript, getDay() returns 0 for Sunday, 1 for Monday, ..., 5 for Friday
  return today.getDay() === 5;
}
export default async function Home() {
  const isFriday = !isTodayFriday();
  let phrase = 'Det är inte fredag';
  if (isFriday) {
    phrase = 'Det är fredag mina bekanta';
  }

  return (
    <div
      className="flex h-screen w-screen flex-col justify-around"
      style={{
        backgroundColor: isFriday ? '#86c0e6' : '#454545',
      }}
    >
      {isFriday && <ConfettiExplosion />}
      <div
        className="text-center font-sans text-7xl font-bold"
        style={{
          color: isFriday ? '#ffffff' : '#a2a9a2',
          textShadow: isFriday
            ? '2px 2px 0 black, -2px -2px 0 black, 2px -2px 0 black, -2px 2px black'
            : 'none',
        }}
      >
        {phrase.toUpperCase()}
      </div>
      {isFriday && (
        <div className="ml-auto mr-auto h-96 w-96 border border-gray-50 shadow-zinc-950 drop-shadow-md">
          <Image
            src="/grodan/fg-sign.jpg"
            alt="Friday"
            width={500}
            height={500}
          />
        </div>
      )}
    </div>
  );
}
