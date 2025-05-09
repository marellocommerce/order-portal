// hooks/useHasCamera.ts
import { useEffect, useState } from 'react';

export function useHasCamera(): boolean {
  const [hasCamera, setHasCamera] = useState(false);

  useEffect(() => {
    async function checkCamera() {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const hasVideoInput = devices.some((device) => device.kind === 'videoinput');
        setHasCamera(hasVideoInput);
      } catch (err) {
        setHasCamera(false);
      }
    }

    checkCamera();
  }, []);

  return hasCamera;
}
