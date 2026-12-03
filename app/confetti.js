"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Enfeite: baixado só depois da hidratação, fora do JavaScript inicial.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const update = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [done]);

  if (!size || done) return null;

  return (
    <ReactConfetti
      {...size}
      recycle={false}
      numberOfPieces={500}
      // Remove o canvas de tela inteira quando a animação termina.
      onConfettiComplete={() => setDone(true)}
    />
  );
}
