"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import AOS from "aos";
import "aos/dist/aos.css";

import HeroSection from "./components/HeroSection";
import DestinationsSection from "./components/DestinationsSection";
import HowItWorks from "./components/HowItWorks";
import TrustSection from "./components/TrustSection";
import ReviewsSection from "./components/ReviewsSection";
import CtaSection from "./components/CtaSection";

export default function Home() {
  const { data: session } = useSession();

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  return (
    <>
      <HeroSection />
      <DestinationsSection />
      <HowItWorks />
      <TrustSection />
      <ReviewsSection />
      {!session && <CtaSection />}
    </>
  );
}