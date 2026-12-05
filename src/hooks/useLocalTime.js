import { useState, useEffect } from 'react';

export function useLocalTime(timeZone = 'Asia/Kolkata') {
  const [formattedTime, setFormattedTime] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-IN', {
          timeZone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        });
        setFormattedTime(formatter.format(now));
      } catch {
        setFormattedTime(new Date().toLocaleTimeString());
      }
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [timeZone]);

  return formattedTime;
}
