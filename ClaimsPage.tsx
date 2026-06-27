import React, { useState, useEffect } from 'react';

export default function Topbar() {
  const [clock, setClock] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Format time with 2-digit hour, minute, second and MYT timezone notation
      const timeString = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      setClock(`${timeString} MYT`);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="topbar">
      <div className="tb-title">CIA™ — <span>Claim Integrity Agents Portal</span></div>
      <div className="tb-right">
        <div className="tb-dot"></div>
        <span className="tb-label">Dual-File Analytics Ready</span>
        <span className="tb-clock">{clock}</span>
        <div className="tb-avatar">HC</div>
      </div>
    </div>
  );
}
