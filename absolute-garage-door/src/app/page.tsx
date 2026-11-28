import { Hero } from "@/components/home/Hero";
import { Trust } from "@/components/home/Trust";
import { Services } from "@/components/home/Services";
import { Why } from "@/components/home/Why";
import { Finder } from "@/components/home/Finder";
import { RecentWork } from "@/components/home/RecentWork";
import { Reviews } from "@/components/home/Reviews";
import { ClosingBand } from "@/components/ClosingBand";

/* Home, in the order a customer needs it: what they do and how to reach
   them, why to believe it, the four kinds of work, why this company, the
   tool for a door that is acting up, the work itself, what customers said,
   and the phone number. Grounds alternate dark and light all the way down. */
export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Services />
      <Why />
      <Finder />
      <RecentWork />
      <Reviews />
      <ClosingBand />
    </>
  );
}
