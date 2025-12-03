import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Restons en contact</h3>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            Vous avez un projet ? Parlons-en ! Je suis toujours ouvert aux nouvelles opportunités.
          </p>
          
          <div className="flex justify-center space-x-6 mb-8">
            <a href="#" className="text-gray-400 hover:text-white">GitHub</a>
            <a href="#" className="text-gray-400 hover:text-white">LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
            <a href="mailto:contact@example.com" className="text-gray-400 hover:text-white">Email</a>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p>© {currentYear} Mon Portfolio. Tous droits réservés.</p>
            <p className="text-gray-500 text-sm mt-2">
              Développé avec React, Vite et Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;