import React, { useState } from 'react';
// import emailjs from '@emailjs/browser'; // Décommentez quand vous configurerez EmailJS

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Pour EmailJS (à configurer plus tard) :
      // await emailjs.send(
      //   'service_id',
      //   'template_id',
      //   formData,
      //   'public_key'
      // );
      
      // Simuler un envoi pour l'instant
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Réinitialiser après 5 secondes
      setTimeout(() => {
        setIsSubmitted(false);
      }, 5000);
      
    } catch (error) {
      alert('Erreur lors de l\'envoi du message');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { 
      icon: "📧", 
      title: "Email", 
      value: "contact@votredomaine.com",
      link: "mailto:contact@votredomaine.com" 
    },
    { 
      icon: "📱", 
      title: "Téléphone", 
      value: "+33 1 23 45 67 89",
      link: "tel:+33123456789" 
    },
    { 
      icon: "📍", 
      title: "Localisation", 
      value: "Paris, France",
      link: "#" 
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Travaillons ensemble</h2>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto">
            Vous avez un projet ? Parlons-en ! Je suis disponible pour des collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Informations de contact */}
          <div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-8">Mes coordonnées</h3>
              
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="flex items-center gap-6 p-4 rounded-xl hover:bg-gray-50 transition-all group"
                  >
                    <div className="text-3xl">{info.icon}</div>
                    <div>
                      <h4 className="font-bold text-gray-800">{info.title}</h4>
                      <p className="text-gray-600 group-hover:text-blue-600 transition">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              {/* Réseaux sociaux */}
              <div className="mt-12">
                <h4 className="font-bold text-gray-800 mb-6">Mes réseaux</h4>
                <div className="flex gap-6">
                  {['GitHub', 'LinkedIn', 'Twitter'].map(social => (
                    <a
                      key={social}
                      href="#"
                      className="p-4 bg-gray-100 rounded-xl hover:bg-blue-100 hover:text-blue-600 transition"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-4xl">✅</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Message envoyé !</h3>
                <p className="text-gray-600">
                  Je vous répondrai dans les plus brefs délais.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold mb-8">Envoyez-moi un message</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Votre nom *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Votre email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2 font-medium">
                      Votre message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-none"
                      placeholder="Décrivez votre projet..."
                      required
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition ${
                      isSubmitting 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700'
                    } text-white`}
                  >
                    {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
                  </button>
                </form>
              </>
            )}
            
            <p className="text-gray-500 text-sm mt-8">
              * Tous les champs sont obligatoires. Je m'engage à répondre sous 24h.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;