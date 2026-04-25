import { BookOpen, Users, Star, Clock, ArrowRight, CheckCircle } from 'lucide-react';

export default function EnseignantDashboard({ profile }) {
  return (
    <div className="animate-in fade-in duration-700 max-w-5xl">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-[#0F172A] tracking-tight drop-shadow-sm">
          Espace Enseignant 👋
        </h1>
        <p className="text-indigo-800 font-bold text-[10px] uppercase tracking-[0.2em] mt-1">
          PROF. {profile?.nom || 'Non défini'}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Action Rapide */}
        <div className="md:col-span-2 bg-white/40 backdrop-blur-xl rounded-[2rem] p-8 border border-white/60 shadow-xl shadow-indigo-900/5 relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div className="bg-indigo-600/90 text-white px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-md">Séance en cours</div>
            <Clock size={20} className="text-indigo-900/40" />
          </div>
          <h2 className="text-3xl font-black text-[#0F172A]">Analyse Numérique</h2>
          <p className="text-indigo-900/70 font-bold text-sm mt-2">L1 Informatique • Salle B204</p>
          
          <div className="mt-8 flex gap-3">
            <button className="bg-indigo-600/90 backdrop-blur-md text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg flex items-center gap-2">
              <BookOpen size={18} /> Remplir le cahier
            </button>
            <button className="bg-white/50 backdrop-blur-md text-indigo-900 border border-white/80 px-6 py-3 rounded-xl font-bold text-sm hover:bg-white/80 transition-all flex items-center gap-2 shadow-sm">
              <Users size={18} /> Présences
            </button>
          </div>
        </div>

        {/* Stats Rapides */}
        <div className="bg-[#0F172A]/80 backdrop-blur-xl rounded-[2rem] p-8 text-white flex flex-col justify-center shadow-xl border border-white/10 relative overflow-hidden">
          <div className="absolute -top-4 -right-4 p-8 opacity-10">
            <Star size={120} />
          </div>
          <p className="text-indigo-200/70 font-bold uppercase text-[10px] tracking-widest mb-2 relative z-10">Note Pédagogique</p>
          <h3 className="text-5xl font-black text-white relative z-10 drop-shadow-md">4.2<span className="text-xl text-white/50">/5</span></h3>
          <p className="text-indigo-300 text-[10px] font-black mt-3 uppercase tracking-wider relative z-10">Basé sur 124 avis</p>
        </div>
      </div>
    </div>
  );
}