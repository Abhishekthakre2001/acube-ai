import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Cloud,
  Cpu,
  ShieldCheck,
} from "lucide-react";

import Header from "../src/components/layout/header";
import Footer from "../src/components/layout/footer";
import Hero from "../src/components/sections/hero";
import Stats from "./../src/components/ui/Stats";
import Expertise from "../src/components/sections/expertise";
import WhyAcube from "../src/components/sections/whyacube";
import Industries from "../src/components/sections/industries";
import Capabilities from "../src/components/sections/Capabilities";
import Products from "../src/components/sections/Products";
import TechEcosystem from "../src/components/sections/TechEcosystem";
import Timeline from "../src/components/sections/Timeline";
import ResponsibleDelivery from "../src/components/sections/ResponsibleDelivery";
import Insights from "../src/components/sections/Insights";
import Faq from "../src/components/sections/Faq";

export default function HomePage() {
  return (
    <>


      <main>
        <Hero />
        <Stats />
        <WhyAcube />
        <Capabilities />
        <Expertise />
        <Industries />
        <Products />
        <TechEcosystem />
        <Timeline />
        <ResponsibleDelivery />
        <Insights />
        <Faq />
      </main>

    </>
  );
}