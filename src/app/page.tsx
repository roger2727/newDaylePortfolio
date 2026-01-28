import { Navbar } from "@/components/Navbar";
import { Video } from "@/components/Video";
import { HeroContent } from "@/components/HeroContent";
import ProjectsCarousel from "@/components/ProjectsCarousel";

import { Suspense } from "react";


export default function Home() {
  return (
    <>
      <div className="relative w-screen h-screen overflow-hidden">
        <Navbar />
        <Suspense fallback={<p>Loading video...</p>}>
          {/* Show landscape video on mobile only */}
          <div className="block md:hidden absolute inset-0 z-0">
            <Video src="/videos/landscapegood.mov" />
          </div>
          {/* Show kalynGood video on laptop and up only */}
          <div className="hidden md:block absolute inset-0 z-0">
            <Video src="/videos/grey.mov" />
          </div>
        </Suspense>
        <HeroContent />
      </div>
      <ProjectsCarousel />
    </>
  );
}
