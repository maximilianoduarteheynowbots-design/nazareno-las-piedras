
import React, { useState, useEffect } from 'react';
import { TimeLeft } from '../types';

interface CountdownProps {
  targetDate: number;
}

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const calculateTimeLeft = (): TimeLeft => {
    const difference = targetDate - new Date().getTime();
    let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimerUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center mx-3 sm:mx-6">
      <div className="text-3xl sm:text-5xl font-bold text-white mb-1">
        {value.toString().padStart(2, '0')}
      </div>
      <div className="text-[10px] sm:text-xs font-semibold text-blue-200 uppercase tracking-widest">
        {label}
      </div>
    </div>
  );

  return (
    <div className="flex justify-center items-center">
      <TimerUnit value={timeLeft.days} label="Días" />
      <div className="text-2xl text-white/50 mb-4">:</div>
      <TimerUnit value={timeLeft.hours} label="Horas" />
      <div className="text-2xl text-white/50 mb-4">:</div>
      <TimerUnit value={timeLeft.minutes} label="Min" />
      <div className="text-2xl text-white/50 mb-4">:</div>
      <TimerUnit value={timeLeft.seconds} label="Seg" />
    </div>
  );
};

export default Countdown;
