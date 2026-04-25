import { useState, useEffect } from 'react';
import { 
  BookOpen, Star, QrCode, Clock, ArrowRight, 
  CheckCircle2, GraduationCap, FileSignature, 
  Send, User, Search, Calendar 
} from 'lucide-react';
import axios from 'axios';

export default function Dashboard({ profile, user }) {
  const isResponsable = profile?.role === 'responsable';
  const [history, setHistory] = useState([]);
  const [showLogbookForm, setShowLogbookForm] = useState(false);
  const [showRatingForm, setShowRatingForm] = useState(false);

  // Couleurs basées sur ta page de connexion
  // Bleu Nuit : #0f172a
  // Indigo : #6366f1

  return (
    <div className="max-w-6xl mx-auto space-y-6 font-sans pb-10 text-[#0f172a]">
      
      {/* --- HEADER ÉLÉGANT (Plus petit) --- */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Bonjour, <span className="text-[#6366f1]">{profile?.prenom || 'lala'}</span> ! 👋
          </h1>
          <p className="text-slate-500 text-sm font-medium">
            Ravi de vous revoir sur votre portail académique.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
          <div className="bg-slate-50 p-2 rounded-xl text-slate-400">
            <Calendar size={18} />
          </div>
          <span className="text-sm font-bold pr-4">Vendredi, 24 Avril</span>
        </div>
      </header>

      {/* --- GRILLE PRINCIPALE --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* COLONNE GAUCHE : CAHIER DE TEXTE (Style "Chic") */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <BookOpen size={20} className="text-[#6366f1]" />
                Cahier de Texte
              </h2>
              {isResponsable && (
                <button 
                  onClick={() => setShowLogbookForm(true)}
                  className="bg-[#0f172a] hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2"
                >
                  <FileSignature size={14} />
                  Nouvelle séance
                </button>
              )}
            </div>

            {/* Liste des cours (Plus compacte) */}
            <div className="space-y-3">
              {history.length > 0 ? (
                history.map((item) => (
                  <div key={item.id} className="group p-4 hover:bg-slate-50 border border-transparent hover:border-slate-100 rounded-2xl transition-all flex items-center gap-4">
                    <div className={`p-2 rounded-xl ${item.est_valide ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'}`}>
                      {item.est_valide ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold">{item.titre_cours}</h3>
                      <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">{item.chapitre_etudie}</p>
                    </div>
                    <ArrowRight size={14} className="text-slate-300 group-hover:text-[#6366f1] transition-colors" />
                  </div>
                ))
              ) : (
                <div className="py-12 text-center">
                   <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Search size={20} className="text-slate-300" />
                   </div>
                   <p className="text-slate-400 text-sm font-medium">Aucun cours enregistré pour le moment.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : ACTIONS (Inspirées des boutons de connexion) */}
        <div className="space-y-6">
          
          {/* Carte QR Code (Style épuré) */}
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="bg-[#6366f1]/10 p-4 rounded-2xl mb-4 text-[#6366f1]">
               <QrCode size={32} />
            </div>
            <h3 className="text-sm font-bold mb-1 text-[#0f172a]">Émargement Numérique</h3>
            <p className="text-slate-400 text-[11px] mb-6">Validez votre présence en un scan.</p>
            <button className="w-full bg-[#0f172a] text-white py-3 rounded-xl text-xs font-bold hover:opacity-90 transition-all shadow-md shadow-slate-200">
              Mon QR Code
            </button>
          </div>

          {/* Carte Évaluation (Utilise la couleur de fond de tes inputs) */}
          <div className="bg-[#f1f3f6] rounded-[2rem] p-6 border border-slate-100">
            <div className="flex items-center gap-3 mb-4 text-[#6366f1]">
              <Star size={20} />
              <h3 className="text-sm font-bold text-[#0f172a]">Avis sur le cours</h3>
            </div>
            <p className="text-slate-500 text-[11px] mb-5 leading-relaxed">
              Donnez votre avis anonyme pour aider vos professeurs à s'améliorer.
            </p>
            <button 
              onClick={() => setShowRatingForm(true)}
              className="w-full bg-white text-[#0f172a] border border-slate-200 py-3 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all flex justify-center items-center gap-2"
            >
              Évaluer <ArrowRight size={14} />
            </button>
          </div>

        </div>
      </div>

      {/* --- MODALE : FORMULAIRE SÉANCE (Inspiré de ton formulaire d'inscription) --- */}
      {showLogbookForm && (
        <div className="fixed inset-0 bg-[#0f172a]/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">Nouvelle Séance</h2>
              <button onClick={() => setShowLogbookForm(false)} className="bg-slate-100 p-2 rounded-full text-slate-400">✕</button>
            </div>
            
            <div className="space-y-4">
               {/* Même style que tes inputs d'inscription */}
               <div className="space-y-1">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-2">Matière</label>
                 <input type="text" className="w-full px-5 py-3 bg-[#f1f3f6] rounded-xl border-none outline-none focus:ring-2 focus:ring-[#6366f1]/20 text-sm" placeholder="Ex: Analyse Numérique" />
               </div>
               
               <div className="space-y-1">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-2">Chapitre</label>
                 <input type="text" className="w-full px-5 py-3 bg-[#f1f3f6] rounded-xl border-none outline-none focus:ring-2 focus:ring-[#6366f1]/20 text-sm" placeholder="Ex: Intégration" />
               </div>

               <div className="space-y-1">
                 <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-2">Résumé</label>
                 <textarea rows="3" className="w-full px-5 py-3 bg-[#f1f3f6] rounded-xl border-none outline-none focus:ring-2 focus:ring-[#6366f1]/20 text-sm resize-none" placeholder="..." />
               </div>

               <button className="w-full bg-[#0f172a] text-white py-4 rounded-xl font-bold text-sm hover:opacity-90 transition-all flex items-center justify-center gap-3 mt-4 shadow-lg shadow-slate-200">
                 Valider la séance <Send size={16} />
               </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODALE : ÉVALUATION --- */}
      {showRatingForm && (
        <div className="fixed inset-0 bg-[#0f172a]/40 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-300 text-center">
            <h2 className="text-xl font-bold mb-2">Notez le cours</h2>
            <p className="text-slate-400 text-xs mb-8">Votre avis reste 100% anonyme.</p>
            
            <div className="flex justify-center gap-2 mb-8">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} className="hover:scale-110 transition-transform">
                  <Star size={28} className="text-slate-200 fill-slate-200 hover:text-amber-400 hover:fill-amber-400 transition-colors" />
                </button>
              ))}
            </div>

            <textarea className="w-full px-5 py-3 bg-[#f1f3f6] rounded-xl border-none outline-none text-sm resize-none mb-4" rows="3" placeholder="Un petit commentaire ?" />
            
            <button className="w-full bg-[#6366f1] text-white py-4 rounded-xl font-bold text-sm shadow-lg shadow-indigo-100 transition-all">
              Soumettre l'avis
            </button>
            <button onClick={() => setShowRatingForm(false)} className="mt-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Annuler</button>
          </div>
        </div>
      )}

    </div>
  );
}