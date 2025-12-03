import React from 'react';

const Skills = () => {
  const skillsData = {
    frontend: [
      { name: "React", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "HTML/CSS", level: 95 },
      { name: "Tailwind CSS", level: 88 }
    ],
    backend: [
      { name: "Node.js", level: 75 },
      { name: "Express", level: 70 }
    ],
    tools: [
      { name: "Git", level: 85 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 65 }
    ]
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Mes Compétences</h2>
        
        <div className="max-w-3xl mx-auto">
          {[...skillsData.frontend, ...skillsData.backend, ...skillsData.tools].map(skill => (
            <div key={skill.name} className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="font-medium">{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;