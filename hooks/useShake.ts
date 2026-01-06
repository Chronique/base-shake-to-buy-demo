import { useEffect } from 'react';

const THRESHOLD = 15; // Sensitivitas guncangan

export const useShake = (onShake: () => void) => {
  useEffect(() => {
    let lastX = 0, lastY = 0, lastZ = 0;
    let lastTime = 0;

    const handleMotion = (event: DeviceMotionEvent) => {
      const current = event.accelerationIncludingGravity;
      if (!current) return;

      const { x, y, z } = current;
      const currentTime = new Date().getTime();

      // Cek setiap 100ms
      if ((currentTime - lastTime) > 100) {
        const diffTime = currentTime - lastTime;
        lastTime = currentTime;

        const speed = Math.abs((x || 0) + (y || 0) + (z || 0) - lastX - lastY - lastZ) / diffTime * 10000;

        if (speed > THRESHOLD) {
          onShake();
        }

        lastX = x || 0;
        lastY = y || 0;
        lastZ = z || 0;
      }
    };

    // Request permission untuk iOS 13+
    if (typeof (DeviceMotionEvent as any)?.requestPermission === 'function') {
      (DeviceMotionEvent as any).requestPermission()
        .then((response: string) => {
          if (response === 'granted') {
            window.addEventListener('devicemotion', handleMotion);
          }
        })
        .catch(console.error);
    } else {
      window.addEventListener('devicemotion', handleMotion);
    }

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [onShake]);
};