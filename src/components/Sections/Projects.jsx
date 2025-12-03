import React from 'react';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: "Site Portfolio",
      description: "Portfolio développé avec React et Tailwind CSS.",
      technologies: ["React", "Tailwind CSS", "Vite"],
      github: "#",
      demo: "#",
      featured: true
    },
    {
      id: 2,
      title: "Application Todo",
      description: "Gestionnaire de tâches avec React.",
      technologies: ["React", "LocalStorage"],
      github: "#",
      demo: "#",
      featured: true
    },
    {
      id: 3,
      title: "Site Vitrine",
      description: "Site vitrine pour un client.",
      technologies: ["HTML", "CSS", "JavaScript"],
      github: "#",
      demo: "#",
      featured: false
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Mes Projets</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map(project => (
            <div 
              key={project.id} 
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.technologies.map(tech => (
                  <span 
                    key={tech}
                    className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex justify-between">
                <a 
                  href={project.github}
                  className="text-gray-700 hover:text-blue-600"
                >
                  GitHub
                </a>
                <a 
                  href={project.demo}
                  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                  Voir la démo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;