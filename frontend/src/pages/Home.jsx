import '../App.css';
import '../animations.css';
import '../mobile.css';

import {
  SITE,
  SOCIALS,
  NAV_LINKS,
  FOOTER_NAV,
  STATS,
  projects,
  skills,
  services,
  experience,
  education,
  achievements,
} from '../data';

import CustomCursor from '../components/CustomCursor';
import ScrollProgress from '../components/ScrollProgress';
import Navbar from '../components/Navbar';
import SideRails from '../components/SideRails';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Hackathons from '../components/Hackathons';
import DeveloperSection from '../components/DeveloperSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  const experienceData = {
    experience,
    education,
  };

  return (
    <div className="portfolio-app-root">
      {/* Custom Desktop Cursor */}
      <CustomCursor />

      {/* Top Scroll Indicator */}
      <ScrollProgress />

      {/* Floating Island Navigation */}
      <Navbar site={SITE} nav={NAV_LINKS} />

      {/* Floating Left & Right Side Rails */}
      <SideRails site={SITE} socials={SOCIALS} />

      {/* Main Content Flow */}
      <main>
        <Hero site={SITE} />
        <About site={SITE} socials={SOCIALS} stats={STATS} />
        <Experience data={experienceData} />
        <Projects projects={projects} />
        <Skills skills={skills} services={services} />
        <Hackathons achievements={achievements} />
        <DeveloperSection site={SITE} />
        <Contact site={SITE} />
      </main>

      {/* Minimal Footer */}
      <Footer site={SITE} socials={SOCIALS} nav={FOOTER_NAV} />
    </div>
  );
}
