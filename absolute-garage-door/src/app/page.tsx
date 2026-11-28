import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { Services } from "@/components/home/Services";
import { WhoWeAre } from "@/components/home/WhoWeAre";
import { Finder } from "@/components/home/Finder";
import { RecentWork } from "@/components/home/RecentWork";
import { Reviews } from "@/components/home/Reviews";
import { ClosingBand } from "@/components/ClosingBand";

/* Home, in the order a shopper needs it: what they do and where, proof in
   four facts, the services, who shows up, the one tool only they have,
   their real work, their real reviews, and how to reach Alex.
   Grounds alternate dark and light so no two dark bands touch. */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
      <WhoWeAre />
      <Finder />
      <RecentWork />
      <Reviews />
      <ClosingBand />
    </>
  );
}
