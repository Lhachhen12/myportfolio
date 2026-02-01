import { FaCode, FaServer, FaTools, FaUsers, FaNetworkWired } from 'react-icons/fa';
import { portfolioData } from '../constants/data';

const Skills = () => {
  const { skills } = portfolioData;

  const SkillCategory = ({ title, icon: Icon, skills }) => (
    <div className="card">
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

  return (
    <section id="skills" className="section-container">
      <h2 className="section-title">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <SkillCategory title="Frontend" icon={FaCode} skills={skills.frontend} />
        <SkillCategory title="Backend" icon={FaServer} skills={skills.backend} />
        <SkillCategory title="Networking" icon={FaNetworkWired} skills={skills.networking} />
        <SkillCategory title="Tools & Technologies" icon={FaTools} skills={skills.tools} />
        <SkillCategory title="Soft Skills" icon={FaUsers} skills={skills.softSkills} />
      </div>
    </section>
  );
};

export default Skills;