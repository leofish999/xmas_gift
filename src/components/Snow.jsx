import { useEffect, useRef } from 'react';

export default function Snow() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const cx = cv.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let flakes = [];
    let raf = 0;

    const resize = () => {
      cv.width = cv.clientWidth;
      cv.height = cv.clientHeight;
      flakes = Array.from({ length: Math.round(cv.width / 12) }, () => ({
        x: Math.random() * cv.width,
        y: Math.random() * cv.height,
        r: Math.random() * 2.2 + 0.6,
        v: Math.random() * 0.6 + 0.3,
      }));
    };

    const frame = () => {
      cx.clearRect(0, 0, cv.width, cv.height);
      cx.fillStyle = 'rgba(255,255,255,.8)';
      for (const f of flakes) {
        cx.beginPath();
        cx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        cx.fill();
        if (!still) {
          f.y += f.v;
          f.x += Math.sin(f.y / 30) * 0.3;
          if (f.y > cv.height) {
            f.y = -4;
            f.x = Math.random() * cv.width;
          }
        }
      }
      if (!still) raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (still) frame();
    });
    ro.observe(cv);
    resize();
    frame();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} />;
}
