import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
// 1. IMPORT FIREBASE (Assure-toi que le chemin vers ton fichier de config est bon)
import { db } from './firebaseConfig'; 
// 2. IMPORTS FIRESTORE
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import logo from './assets/Logo1Transparent-cropped.png';

const WaitlistPage = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [lang, setLang] = useState(() => {
    try {
      const nl = typeof navigator !== 'undefined' ? (navigator.language || navigator.userLanguage || (navigator.languages && navigator.languages[0])) : null;
      if (nl && nl.toLowerCase().startsWith('fr')) return 'fr';
      return 'en';
    } catch (e) {
      return 'fr';
    }
  });

  const texts = {
    fr: {
      headline: `Le journal de bord ultime \n pour vos animes.`,
      description: `Notez, critiquez et partagez votre passion. Rejoignez la beta privée pour tester l'application avant tout le monde.`,
      placeholder: 'Votre adresse email...',
      submit: "Rejoindre la liste d'attente",
      loading: "Inscription en cours...",
      noSpam: "Pas de spam, promis. Uniquement pour l'accès beta.",
      successTitle: "Vous êtes sur la liste !",
      successMessage: "Merci pour votre soutien. Nous vous enverrons un email dès que votre accès sera prêt.",
      footer: '© 2026 Yomeku. Construit par un fan, pour les fans.'
    },
    en: {
      headline: `The ultimate tracking journal \n for your anime.`,
      description: `Discover, rate, and share your passion. Join the private beta to test the app before anyone else.`,
      placeholder: 'Your email address...',
      submit: 'Join the waitlist',
      loading: 'Signing up...',
      noSpam: 'No spam — only for beta access.',
      successTitle: "You're on the list!",
      successMessage: "Thanks for your support. We'll email you when access is ready.",
      footer: '© 2026 Yomeku. Built by a fan, for the fans.'
    }
  };

  const backdropUrl = "https://image.tmdb.org/t/p/original/rBOnrVlck7BIlGeWVlzYiZeg4l2.jpg";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Vérification que la DB est bien initialisée
      if (!db) {
        throw new Error("Base de données non configurée.");
      }

      // ENVOI RÉEL À FIRESTORE ACTIF
      await addDoc(collection(db, "waitlist"), { 
        email: email, 
        signupDate: serverTimestamp() 
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error("Erreur d'inscription: ", err);
      setError("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-white font-sans flex flex-col justify-center items-center relative overflow-hidden">
      
      {/* BACKGROUND CINÉMATOGRAPHIQUE */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center scale-105 opacity-50"
          style={{ backgroundImage: `url(${backdropUrl})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1120]/80 via-[#0b1120]/60 to-[#0b1120]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0b1120_100%)]"></div>
      </div>

      {/* CONTENU CENTRAL */}
      <div className="relative z-10 w-full max-w-2xl px-6 text-center flex flex-col items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-3 mb-6">
          <img src={logo} alt="Yomeku Logo" className="w-12 h-12 md:w-14 md:h-14 drop-shadow-lg" />
          <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-wider drop-shadow-lg">
            YOMEKU<span className="text-blue-500">.</span>
          </h1>
          <button
            type="button"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className="ml-3 text-sm text-gray-300 bg-white/5 px-3 py-1 rounded-full"
            aria-label="Toggle language"
          >
            {lang === 'fr' ? 'FR' : 'EN'}
          </button>
        </div>

        <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight whitespace-pre-line">
          {texts[lang].headline}
        </h2>

        <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
          {texts[lang].description}
        </p>

        {/* FORMULAIRE D'ATTENTE */}
        {!isSubmitted ? (
          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
            <div className="relative">
              <input 
                type="email" 
                required
                placeholder={texts[lang].placeholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition backdrop-blur-md"
              />
            </div>
            
            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-full px-6 py-4 transition flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] disabled:opacity-70"
            >
              {isLoading ? (
                <span className="animate-pulse">{texts[lang].loading}</span>
              ) : (
                <>
                  {texts[lang].submit} <ArrowRight size={20} />
                </>
              )}
            </button>
            <p className="text-xs text-gray-500 mt-2">{texts[lang].noSpam}</p>
          </form>
        ) : (
          /* MESSAGE DE SUCCÈS */
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-2xl p-8 flex flex-col items-center gap-4 animate-in zoom-in duration-300">
            <CheckCircle2 size={48} className="text-blue-500" />
            <h3 className="text-2xl font-bold text-white">{texts[lang].successTitle}</h3>
            <p className="text-gray-300">{texts[lang].successMessage}</p>
          </div>
        )}

      </div>

      {/* FOOTER */}
      <div className="absolute bottom-6 w-full text-center text-xs text-gray-600">
        {texts[lang].footer}
      </div>

    </div>
  );
};

export default WaitlistPage;