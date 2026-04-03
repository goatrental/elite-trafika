"use client";

import { useState } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import TysonSection from "@/components/TysonSection";
import About from "@/components/About";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <LoadingScreen onDone={() => setLoaded(true)} />
      {loaded && <Navbar />}
      <main>
        <Hero loaded={loaded} />
        <Categories />
        <TysonSection />
        <About />
      </main>
      <Footer />
      {loaded && <WhatsAppButton />}
    </>
  );
}
