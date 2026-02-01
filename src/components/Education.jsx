import { FaGraduationCap } from 'react-icons/fa';
import { portfolioData } from '../constants/data';

const Education = () => {
  const { education } = portfolioData;

  return (
    <section id="education" className="section-container">
      <h2 className="section-title">
        <FaGraduationCap className="inline mr-2" />
        Education
      </h2>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <div key={index} className="card">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {edu.degree}
                </h3>
                <p className="text-lg text-primary-600 dark:text-primary-400 mb-2">
                  {edu.university}
                </p>
              </div>
              <span className="px-4 py-2 bg-primary-100 text-primary-700 rounded-full mt-2 md:mt-0 dark:bg-primary-900/30 dark:text-primary-300">
                {edu.duration}
              </span>
            </div>
            {edu.gpa && (
              <div className="mb-4">
                <p className="text-gray-600 dark:text-gray-400">
                  <strong>GPA:</strong> {edu.gpa}
                </p>
              </div>
            )}
            <div>
              <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Highlights & Achievements:
              </h4>
              <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
                {edu.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;