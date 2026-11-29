import { Hero } from "@/components/home/Hero";
import { Trust } from "@/components/home/Trust";
import { Services } from "@/components/home/Services";
import { Why } from "@/components/home/Why";
import { Finder } from "@/components/home/Finder";
import { RecentWork } from "@/components/home/RecentWork";
import { Reviews } from "@/components/home/Reviews";
import { ClosingBand } from "@/components/ClosingBand";

/* Home introduces the company: what it does and how to reach it, how it
   operates, its four services, its approach, the problem guide, completed
   projects, customer reviews, and the call to action. Grounds alternate dark and light all the way down. */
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
