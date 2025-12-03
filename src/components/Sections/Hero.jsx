import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-blue-900 text-white pt-16">
      <div className="container mx-auto px-4 text-center">
        {/* Avatar/Photo */}
        <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-8 rounded-full overflow-hidden border-4 border-white/20">
          <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-4xl md:text-5xl">👨‍💻</span>
            {/* Remplacez par votre photo : */}
            {/* <img src="/photo.jpg" alt="Votre nom" className="w-full h-full object-cover" /> */}
          </div>
        </div>

        {/* Titre et description */}
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Gora GUEYE
          </span>
          <br />
          <span className="text-2xl md:text-4xl font-normal">ETUDIANT</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
          Développeur passionné spécialisé en developpement frontend. 
          Je transforme des idées en applications web performantes.
        </p>

        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="#projects"
            className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-lg hover:shadow-xl"
          >
            📁 Voir mes projets
          </a>
          <a 
            href="#contact"
            className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all border border-white/20"
          >
            📧 Me contacter
          </a>
        </div>

        {/* Indicateur scroll */}
        <div className="mt-20 animate-bounce">
          <a href="#projects" className="text-gray-400 hover:text-white">
            <svg className="w-8 h-8 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;