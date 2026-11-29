import React, { useEffect, useState } from 'react';

export const InteractiveCounter = ({ to, duration = 1.5, suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Extract numeric values (handling decimals, commas)
    const numericStr = to.replace(/[^\d.]/g, '');
    const end = parseFloat(numericStr);
    
    if (isNaN(end)) {
      setCount(to); // Fallback to static text if no numbers found
      return;
    }
    
    let startTime = null;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      const current = progress * end;
      setCount(current);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    
    requestAnimationFrame(animate);
  }, [to, duration]);

  const hasDecimals = to.includes('.');
  const displayVal = typeof count === 'number'
    ? (hasDecimals ? count.toFixed(1) : Math.floor(count).toLocaleString())
    : count;

  return (
    <span>{displayVal}{suffix}</span>
  );
};
