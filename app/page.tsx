
import { MotionConfig } from "framer-motion";

import BrandIntro from "./components/BrandIntro";
import Header from "./components/Header";
import Hero from "./components/Hero";

import { ProductExperienceProvider } from "./components/ProductExperience";

import SetYourOwnTable from "./components/SetYourOwnTable";
import Kitchen from "./components/Kitchen";
import MenuBook from "./components/MenuBook";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen w-full overflow-x-hidden bg-[#e51c2b]">

        {/* CINEMATIC BRAND INTRO */}
        <BrandIntro />

        {/* MAIN NAVIGATION */}
        <Header />

        {/* SINGLE HERO SECTION */}
        <ProductExperienceProvider>
          <Hero />
        </ProductExperienceProvider>

        {/* OTHER HOMEPAGE SECTIONS */}
        <SetYourOwnTable />
        <Kitchen />
        <MenuBook />

      </main>
    </MotionConfig>
  );
}
