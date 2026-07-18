import Navbar from "@/components/navbar";
import Intro from "@/components/intro";
import About from "@/components/about";
import Skills from "@/components/skills";
import TimeLine from "@/components/timeline_component";
import Project from "@/components/project";
import Email from "@/components/contact";
import Footer from "@/components/footer";
import Section from "@/components/ui/section";

export default function Home() {
  return (
    <main className="bg-canvas">
      <Navbar />
      <Intro />

      <Section id="about_section" index="01" label="About" title="Who I am">
        <About />
      </Section>

      <Section id="skill_section" index="02" label="Stack" title="What I work with">
        <Skills />
      </Section>

      <Section id="experince_section" index="03" label="Experience" title="Where I've built">
        <TimeLine />
      </Section>

      <Section id="project_section" index="04" label="Selected work" title="Things I've shipped">
        <Project />
      </Section>

      <Section id="contact_section" index="05" label="Contact" title="Get in touch">
        <Email />
      </Section>

      <Footer />
    </main>
  );
}
