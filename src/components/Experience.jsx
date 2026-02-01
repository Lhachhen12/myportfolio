import { FaBriefcase } from 'react-icons/fa';
import { portfolioData } from '../constants/data';

const Experience = () => {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="section-container">
      <h2 className="section-title">
        <FaBriefcase className="inline mr-2" />
        Experience
      </h2>
      <div className="space-y-8">
        {experience.map((exp, index) => (
          <div key={index} className="card">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">
                  {exp.role}
                </h3>
                <p className="text-lg text-primary-600 dark:text-primary-400">
                  {exp.organization}
                </p>
              </div>
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full mt-2 md:mt-0 dark:bg-primary-900/30 dark:text-primary-300">
                {exp.duration}
              </span>
            </div>
            <ul className="list-disc list-inside space-y-2 mb-4 text-gray-600 dark:text-gray-400">
              {exp.responsibilities.map((resp, idx) => (
                <li key={idx}>{resp}</li>
              ))}
            </ul>
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Technologies:</h4>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm dark:bg-gray-700 dark:text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
