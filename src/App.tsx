import { Instagram } from 'lucide-react';
import './App.css';

function App() {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <header className="relative h-screen flex items-center justify-center overflow-hidden hero-bg">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <img alt="Travel Day Logo" className="w-24 h-24 mb-6 mx-auto rounded-full" src="/logo.png" />
            <div className="flex items-center space-x-3 mb-8 bg-white/10 p-2 pr-6 rounded-full glass-hero">
              <img alt="Digital Valley Logo" className="w-10 h-10 rounded-full" src="/DV.png" />
              <span className="text-sm font-semibold text-white tracking-wide">DIGITAL VALLEY ESGEN CLUB</span>
            </div>
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-accent/20 border border-accent/30 text-accent font-medium text-sm">
              <span className="flex items-center"><span className="material-icons-round text-sm mr-2">event</span> 16 Février 2025 • Journée de la Résilience du Tourisme</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold text-white mb-6 tracking-tight">
              TRAVEL <span className="text-accent">DAY</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-200 mb-10 font-light leading-relaxed">
              Digitalize Your Travel. Un événement éducatif, innovant et environnemental pour promouvoir le voyage basé sur la digitalisation et la responsabilité.
            </p>
            <div className="glass-hero rounded-2xl p-6 md:p-8 flex flex-wrap justify-center gap-8 md:gap-16">
              <div className="flex items-center space-x-3">
                <span className="material-icons-round text-accent">calendar_today</span>
                <div className="text-left">
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Date</p>
                  <p className="text-white font-medium">16 Février 2025</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="material-icons-round text-accent">schedule</span>
                <div className="text-left">
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Horaire</p>
                  <p className="text-white font-medium">09h00 - 15h00</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <span className="material-icons-round text-accent">location_on</span>
                <div className="text-left">
                  <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Lieu</p>
                  <p className="text-white font-medium">ESGEN, Koléa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <section className="py-24 bg-background-light dark:bg-background-dark">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">À Propos</p>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-8 text-slate-900 dark:text-white">Qu'est-ce que Travel Day?</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
              <span className="font-bold text-primary">Travel Day</span> est un événement à caractère éducatif, innovant et environnemental, organisé par le club scientifique <span className="font-bold text-slate-900 dark:text-white">Digital Valley ESGEN</span> à l'occasion de la Journée Internationale de la Résilience du Tourisme.
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              L'événement vise à réunir les acteurs de l'écosystème du voyage et du tourisme afin de promouvoir une nouvelle vision du voyage basée sur la <span className="text-accent font-semibold">digitalisation</span>, la <span className="text-accent font-semibold">responsabilité environnementale</span> et la <span className="text-accent font-semibold">résilience</span>.
            </p>
          </div>
          <div className="mt-20">
            <h3 className="text-2xl font-bold text-center mb-12">Nos Objectifs</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start space-x-4">
                <span className="material-icons-round text-accent bg-accent/10 p-2 rounded-lg">check_circle</span>
                <p className="font-medium">Promouvoir la digitalisation du secteur du voyage</p>
              </div>
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start space-x-4">
                <span className="material-icons-round text-accent bg-accent/10 p-2 rounded-lg">check_circle</span>
                <p className="font-medium">Mettre en valeur les startups et agences de voyage</p>
              </div>
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start space-x-4">
                <span className="material-icons-round text-accent bg-accent/10 p-2 rounded-lg">check_circle</span>
                <p className="font-medium">Sensibiliser à la protection de l'environnement</p>
              </div>
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start space-x-4">
                <span className="material-icons-round text-accent bg-accent/10 p-2 rounded-lg">check_circle</span>
                <p className="font-medium">Encourager le tourisme responsable et durable</p>
              </div>
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start space-x-4">
                <span className="material-icons-round text-accent bg-accent/10 p-2 rounded-lg">check_circle</span>
                <p className="font-medium">Offrir des conseils pratiques pour le camping</p>
              </div>
              <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-start space-x-4">
                <span className="material-icons-round text-accent bg-accent/10 p-2 rounded-lg">check_circle</span>
                <p className="font-medium">Créer un espace de rencontre et de networking</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Les Espaces</p>
            <h2 className="text-4xl font-extrabold">Découvrez Nos Espaces</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="group bg-card-light dark:bg-card-dark p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-round text-primary text-3xl">lightbulb</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Espace Exposition</h3>
              <p className="text-slate-500 mb-6 font-medium">Startups & Agences de voyage</p>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Stands d'exposition</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Présentation de solutions digitales</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Démonstrations et échanges</li>
              </ul>
            </div>
            <div className="group bg-card-light dark:bg-card-dark p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-round text-accent text-3xl">terrain</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Espace Camping & Outdoor</h3>
              <p className="text-slate-500 mb-6 font-medium">Présentation de matériel de camping</p>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Tentes, sacs, équipements</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Démonstration en direct</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Conseils pour débutants</li>
              </ul>
            </div>
            <div className="group bg-card-light dark:bg-card-dark p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-round text-orange-500 text-3xl">eco</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Espace Impact & Environnement</h3>
              <p className="text-slate-500 mb-6 font-medium">Actions pour la planète</p>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Plantation d'arbres</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Collecte de déchets</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Sensibilisation à la nature</li>
              </ul>
            </div>
            <div className="group bg-card-light dark:bg-card-dark p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-icons-round text-purple-600 text-3xl">groups</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Espace Networking & Animations</h3>
              <p className="text-slate-500 mb-6 font-medium">Échanges et moments de détente</p>
              <ul className="space-y-3">
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Échanges entre participants</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Giveaways et jeux</li>
                <li className="flex items-center text-slate-600 dark:text-slate-400"><span className="material-icons-round text-xs mr-2 text-accent">circle</span> Moments de discussion</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-white dark:bg-background-dark">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Programme</p>
            <h2 className="text-4xl font-extrabold">Déroulement de la Journée</h2>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-4">
              <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl hover:translate-x-2 transition-transform border border-slate-100 dark:border-slate-800">
                <span className="text-accent font-bold w-32 shrink-0">09h00 - 09h30</span>
                <div className="w-1 h-8 bg-slate-200 dark:bg-slate-700 mx-6 rounded-full"></div>
                <p className="font-medium text-lg">Accueil & enregistrement</p>
              </div>
              <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl hover:translate-x-2 transition-transform border border-slate-100 dark:border-slate-800">
                <span className="text-accent font-bold w-32 shrink-0">09h30 - 12h00</span>
                <div className="w-1 h-8 bg-slate-200 dark:bg-slate-700 mx-6 rounded-full"></div>
                <p className="font-medium text-lg">Exposition Startups & Agences + Showcase Camping</p>
              </div>
              <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl hover:translate-x-2 transition-transform border border-slate-100 dark:border-slate-800">
                <span className="text-accent font-bold w-32 shrink-0">12h00 - 13h00</span>
                <div className="w-1 h-8 bg-slate-200 dark:bg-slate-700 mx-6 rounded-full"></div>
                <p className="font-medium text-lg">Pause déjeuner</p>
              </div>
              <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl hover:translate-x-2 transition-transform border border-slate-100 dark:border-slate-800">
                <span className="text-accent font-bold w-32 shrink-0">13h00 - 14h00</span>
                <div className="w-1 h-8 bg-slate-200 dark:bg-slate-700 mx-6 rounded-full"></div>
                <p className="font-medium text-lg">Plantation d'arbres & collecte de déchets</p>
              </div>
              <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl hover:translate-x-2 transition-transform border border-slate-100 dark:border-slate-800">
                <span className="text-accent font-bold w-32 shrink-0">14h00 - 14h30</span>
                <div className="w-1 h-8 bg-slate-200 dark:bg-slate-700 mx-6 rounded-full"></div>
                <p className="font-medium text-lg">Conseils camping & session Q&A</p>
              </div>
              <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl hover:translate-x-2 transition-transform border border-slate-100 dark:border-slate-800">
                <span className="text-accent font-bold w-32 shrink-0">14h30 - 14h50</span>
                <div className="w-1 h-8 bg-slate-200 dark:bg-slate-700 mx-6 rounded-full"></div>
                <p className="font-medium text-lg">Giveaways</p>
              </div>
              <div className="flex items-center bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl hover:translate-x-2 transition-transform border border-slate-100 dark:border-slate-800">
                <span className="text-accent font-bold w-32 shrink-0">14h50 - 15h00</span>
                <div className="w-1 h-8 bg-slate-200 dark:bg-slate-700 mx-6 rounded-full"></div>
                <p className="font-medium text-lg text-primary">Clôture & photo de groupe</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <p className="text-blue-200 font-bold tracking-widest uppercase text-sm mb-4">Participants</p>
            <h2 className="text-4xl font-extrabold mb-4">Qui Participera?</h2>
            <p className="text-blue-100">+ Membres du club Digital Valley et visiteurs</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center border border-white/10">
              <p className="text-5xl font-black mb-2">05</p>
              <p className="text-sm font-medium text-blue-100 leading-tight">Startups spécialisées dans le voyage et la technologie touristique</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center border border-white/10">
              <p className="text-5xl font-black mb-2">03</p>
              <p className="text-sm font-medium text-blue-100 leading-tight">Agences de voyage</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center border border-white/10">
              <p className="text-5xl font-black mb-2">02</p>
              <p className="text-sm font-medium text-blue-100 leading-tight">Organisations non gouvernementales (ONG)</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl text-center border border-white/10">
              <p className="text-5xl font-black mb-2">01</p>
              <p className="text-sm font-medium text-blue-100 leading-tight">Influenceur / expert en camping et outdoor</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Public Cible</p>
            <h2 className="text-4xl font-extrabold">Pour Qui?</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl flex items-center space-x-4 shadow-sm">
              <span className="material-icons-round text-primary">school</span>
              <span className="font-semibold">Étudiants universitaires</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl flex items-center space-x-4 shadow-sm">
              <span className="material-icons-round text-primary">explore</span>
              <span className="font-semibold">Jeunes passionnés de voyage et d'aventure</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl flex items-center space-x-4 shadow-sm">
              <span className="material-icons-round text-primary">business</span>
              <span className="font-semibold">Startups et agences de voyage</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl flex items-center space-x-4 shadow-sm">
              <span className="material-icons-round text-primary">public</span>
              <span className="font-semibold">Associations et ONG environnementales</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl flex items-center space-x-4 shadow-sm">
              <span className="material-icons-round text-primary">hiking</span>
              <span className="font-semibold">Amateurs de camping et d'excursions</span>
            </div>
            <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl flex items-center space-x-4 shadow-sm">
              <span className="material-icons-round text-primary">groups</span>
              <span className="font-semibold">Clubs et organisations universitaires</span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-white dark:bg-background-dark">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Notre Équipe</p>
            <h2 className="text-4xl font-extrabold mb-4">Digital Valley ESGEN Club</h2>
            <p className="text-slate-500">École Supérieure de Gestion et d'Économie Numérique<br />Pôle universitaire de Koléa - TIPAZA</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-slate-50 dark:bg-slate-800/30 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="w-24 h-24 bg-emerald-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-emerald-500/20">R</div>
              <h4 className="text-xl font-extrabold mb-1">Ritadj Messadia</h4>
              <p className="text-primary font-bold mb-4">Présidente</p>
              <p className="text-sm text-slate-500 flex items-center justify-center gap-2"><span className="material-icons-round text-xs">phone</span> 0657599514</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/30 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="w-24 h-24 bg-cyan-600 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-cyan-600/20">M</div>
              <h4 className="text-xl font-extrabold mb-1">Mehdi Kernou</h4>
              <p className="text-primary font-bold mb-4">Vice-président</p>
              <p className="text-sm text-slate-500 flex items-center justify-center gap-2"><span className="material-icons-round text-xs">phone</span> 0556074842</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/30 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="w-24 h-24 bg-indigo-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-indigo-500/20">K</div>
              <h4 className="text-xl font-extrabold mb-1">Kouache Fayez</h4>
              <p className="text-primary font-bold mb-4">Responsable Marketing</p>
              <p className="text-sm text-slate-500 flex items-center justify-center gap-2"><span className="material-icons-round text-xs">phone</span> 0796304916</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-slate-50 dark:bg-slate-800/30 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="w-24 h-24 bg-teal-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-teal-500/20">N</div>
              <h4 className="text-xl font-extrabold mb-1">Nour Khnouf</h4>
              <p className="text-primary font-bold mb-4">Responsable Relations Extérieures</p>
              <p className="text-sm text-slate-500 flex items-center justify-center gap-2"><span className="material-icons-round text-xs">phone</span> 0541943169</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/30 p-8 rounded-3xl text-center border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all">
              <div className="w-24 h-24 bg-blue-800 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-blue-800/20">D</div>
              <h4 className="text-xl font-extrabold mb-1">Dounya Amrouche</h4>
              <p className="text-primary font-bold mb-4">GRH</p>
              <p className="text-sm text-slate-500 flex items-center justify-center gap-2"><span className="material-icons-round text-xs">phone</span> 0542265487</p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-primary font-bold tracking-widest uppercase text-sm mb-4">Partenariat</p>
            <h2 className="text-4xl font-extrabold mb-4">Sponsors & Partenaires</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Soutenus par nos partenaires et sponsors qui croient en l'empowerment de la prochaine génération de leaders.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            {['/partners/1.png', '/partners/2.png', '/partners/3.png'].map((logo, i) => (
              <div key={i} className="bg-white dark:bg-slate-800 p-8 rounded-2xl flex flex-col items-center justify-center border border-slate-100 dark:border-slate-700 hover:shadow-lg transition-all h-48">
                <img src={logo} alt={`Partner ${i + 1}`} className="max-h-24 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300" />
              </div>
            ))}
          </div>
          <div className="text-center">
            <a className="text-primary font-bold hover:underline flex items-center justify-center gap-2" href="#">Intéressé par un partenariat? Contactez-nous <span className="material-icons-round text-sm">arrow_forward</span></a>
          </div>
        </div>
      </section>
      <footer className="pt-24 pb-12 bg-slate-950 text-white relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-accent font-bold tracking-widest uppercase text-sm mb-4">Contact</p>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Rejoignez l'Expérience Travel Day</h2>
            <p className="text-slate-400 text-lg">Digitalize Your Travel</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a className="bg-slate-900 hover:bg-slate-800 border border-slate-800 px-6 py-3 rounded-xl flex items-center gap-3 transition-all" href="https://www.instagram.com/digitalvalley_esgen/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-6 h-6 text-white" />
              <span className="font-medium">Instagram</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-24">
            <a className="bg-accent/10 hover:bg-accent/20 border border-accent/20 p-6 rounded-2xl flex items-center justify-center gap-4 group transition-all" href="mailto:digitalvalley@esgen.edu.dz">
              <span className="material-icons-round text-accent group-hover:scale-110 transition-transform">mail</span>
              <span className="text-lg font-bold">digitalvalley@esgen.edu.dz</span>
            </a>
            <a className="bg-primary/10 hover:bg-primary/20 border border-primary/20 p-6 rounded-2xl flex items-center justify-center gap-4 group transition-all" href="tel:+213556074842">
              <span className="material-icons-round text-primary group-hover:scale-110 transition-transform">call</span>
              <span className="text-lg font-bold">+213 556 07 48 42</span>
            </a>
          </div>
          <div className="border-t border-slate-900 pt-12 flex flex-col items-center">
            <div className="flex items-center gap-3 mb-6">
              <img alt="Digital Valley Logo" className="w-8 h-8 rounded-full" src="/DV.png" />
              <p className="font-bold">Digital Valley ESGEN Club</p>
            </div>
            <p className="text-slate-500 text-sm text-center">
              © 2025 Travel Day. Tous droits réservés. | École Supérieure de Gestion et d'Économie Numérique
            </p>
          </div>
        </div>
      </footer >
      <div className="fixed bottom-6 right-6 z-50">
        <button className="w-12 h-12 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-full shadow-2xl flex items-center justify-center border border-slate-200 dark:border-slate-700" onClick={toggleDarkMode}>
          <span className="material-icons-round">dark_mode</span>
        </button>
      </div>
    </div >
  );
}

export default App;
