import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Curriculum } from "@/components/Curriculum";
import { Funnel } from "@/components/Funnel";
import { Method } from "@/components/Method";
import { Audience } from "@/components/Audience";
import { Journey } from "@/components/Journey";
import { Build } from "@/components/Build";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Intro />
        <Curriculum />
        <Funnel />
        <Method />
        <Audience />
        <Journey />
        <Build />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
