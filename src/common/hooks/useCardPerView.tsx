"use client";

import { useEffect, useState } from "react";

function getCardsPerView(): number {
  if (typeof window === "undefined") return 3;
  if (window.innerWidth < 768) return 1;
  if (window.innerWidth < 1024) return 2;
  if (window.innerWidth < 1440) return 3;
  return 4;
}

function getStep(): number {
  if (typeof window === "undefined") return 2;
  return window.innerWidth < 768 ? 1 : 2;
}

export default function useResponsive() {
  const [cardsPerView, setCardsPerView] = useState<number>(getCardsPerView);
  const [step, setStep] = useState<number>(getStep);

  useEffect(() => {
    const onResize = () => {
      setCardsPerView(getCardsPerView());
      setStep(getStep());
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return { cardsPerView, step };
}