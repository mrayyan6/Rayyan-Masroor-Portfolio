import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectStory from "@/components/ProjectStory";
import Projects from "@/components/Projects";
import CaseStudies from "@/components/CaseStudies";
import Toolbox from "@/components/Toolbox";
import Stats from "@/components/Stats";
import GithubContributions from "@/components/GithubContributions";
import Contact from "@/components/Contact";
import AskRayyan from "@/components/AskRayyan";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProjectStory />
        <Projects />
        <CaseStudies />
        <Toolbox />
        <Stats />
        <GithubContributions />
      </main>
      <Contact />
      <AskRayyan />
    </>
  );
}
