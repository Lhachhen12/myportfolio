import { portfolioData } from '../constants/data';
import { FaUser, FaRocket, FaHeart } from 'react-icons/fa';

const About = () => {
  const { personalInfo } = portfolioData;

  return (
    <section className="section-container py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-title mb-12">About Me</h2>
        
        <div className="card p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary-500 dark:border-primary-400 shadow-xl">
              <img
                src="/lhachhen.png"
                alt={personalInfo.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                {personalInfo.name}
              </h3>
              <p className="text-xl text-primary-600 dark:text-primary-400 mb-4">
                {personalInfo.role}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                {personalInfo.intro}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
              <FaUser className="text-primary-600 dark:text-primary-400 text-2xl" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
              Background
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              BSC CSIT student at St. Lawrence College with hands-on experience in web development and networking.
              Passionate about creating efficient and scalable technological solutions.
            </p>
          </div>

          <div className="card text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
              <FaRocket className="text-primary-600 dark:text-primary-400 text-2xl" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
              Mission
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              To bridge the gap between development and networking, building robust systems that are both functional and secure.
              Always learning and adapting to new technologies.
            </p>
          </div>

          <div className="card text-center p-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-4">
              <FaHeart className="text-primary-600 dark:text-primary-400 text-2xl" />
            </div>
            <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
              Values
            </h4>
            <p className="text-gray-600 dark:text-gray-400">
              Believe in clean code, strong security practices, and continuous improvement.
              Advocate for user-centered design and robust network infrastructure.
            </p>
          </div>
        </div>

        <div className="card p-8">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">
            My Journey
          </h3>
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mr-4">
                <span className="text-primary-600 dark:text-primary-400 font-bold">1</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Academic Foundation
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Graduated from Shree Sansari Mai Academy and Saipal Academy, building strong fundamentals
                  in computer science and mathematics before pursuing BSC CSIT at St. Lawrence College.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mr-4">
                <span className="text-primary-600 dark:text-primary-400 font-bold">2</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Professional Experience
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Worked at NNINE Solution Pvt. Ltd. as Full-Stack Developer & Network Support,
                  gaining practical experience in web development and network configuration.
                </p>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mr-4">
                <span className="text-primary-600 dark:text-primary-400 font-bold">3</span>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                  Current Focus
                </h4>
                <p className="text-gray-600 dark:text-gray-400">
                  Currently expanding expertise in modern frameworks, cloud technologies, and advanced networking concepts
                  while working on personal projects and contributing to open-source.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;