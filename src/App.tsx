import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Resume } from './components/Resume';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { useResumeAsset } from './hooks/useResumeAsset';

export function App() {
  const { hasPdfFile, resumePath, resumeFilename } = useResumeAsset();
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#FFFDF7] text-[#526174]">
      <Navbar />
      <main>
        <Hero
          hasPdfFile={hasPdfFile}
          resumePath={resumePath}
          resumeFilename={resumeFilename}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Resume
          hasPdfFile={hasPdfFile}
          resumePath={resumePath}
          resumeFilename={resumeFilename}
          onOpenResumeModal={() => setResumeModalOpen(true)}
        />
        <Contact />
      </main>
      <Footer />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
        hasPdfFile={hasPdfFile}
        resumePath={resumePath}
      />
    </div>
  );
}

export default App;
