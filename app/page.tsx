import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Research } from "@/components/sections/Research";
import { MoreProjects } from "@/components/sections/MoreProjects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Credentials } from "@/components/sections/Credentials";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Work />
      <Research />
      <MoreProjects />
      <About />
      <Experience />
      <Skills />
      <Credentials />
      <Contact />
    </>
  );
}
