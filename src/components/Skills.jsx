import { FaCode, FaServer, FaTools, FaUsers, FaNetworkWired } from 'react-icons/fa';
import { portfolioData } from '../constants/data';
import MobileSlider from './MobileSlider'; // ← shared carousel

const Skills = () => {
  const { skills } = portfolioData;

  /* ── single skill-category card ── */
  const SkillCategory = ({ title, icon: Icon, skills }) => (
    <div className="card h-full">
      <div className="flex items-center mb-4">
        <Icon className="text-primary-600 dark:text-primary-400 mr-2" size={24} />
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm dark:bg-primary-900/30 dark:text-primary-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );

  /* ── mapped cards (shared) ── */
  const cards = [
    <SkillCategory key="fe"  title="Frontend"            icon={FaCode}          skills={skills.frontend}    />,
    <SkillCategory key="be"  title="Backend"             icon={FaServer}        skills={skills.backend}     />,
    <SkillCategory key="net" title="Networking"          icon={FaNetworkWired}  skills={skills.networking}  />,
    <SkillCategory key="tl"  title="Tools &amp; Technologies" icon={FaTools}    skills={skills.tools}       />,
    <SkillCategory key="ss"  title="Soft Skills"         icon={FaUsers}         skills={skills.softSkills}  />,
  ];

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">Skills</h2>

      {/* Mobile: carousel  |  Desktop (md+): original 3-col grid */}
      <div className="md:hidden">
        <MobileSlider>{cards}</MobileSlider>
      </div>
      <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards}
      </div>
    </section>
  );
};

export default Skills;