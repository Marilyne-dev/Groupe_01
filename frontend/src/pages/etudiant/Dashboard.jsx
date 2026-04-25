import { useState, useEffect } from 'react';
import { 
  BookOpen, Star, QrCode, Clock, ArrowRight, 
  CheckCircle2, GraduationCap, FileSignature, 
  Send, Calendar, Search, Loader2 
} from 'lucide-react';
import axios from 'axios';

export default function Dashboard({ profile, user }) {
  const isResponsable = profile?.role === 'responsable';
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';

  // États pour les données
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // États pour les modales
  const [showLogbookForm, setShowLogbookForm] = useState(false);
  const [showRatingForm, setShowRatingForm] = useState(false);

  // États pour les formulaires (Avis)
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  
  // États pour le Cahier de texte (Responsable)
  const [logbookData, setLogbookData] = useState({ titre: '', chapitre: '', resume: '' });

  // 1. Charger les cours au démarrage
  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(`${apiUrl}/api/sessions/history`);
      setHistory(res.data);
    } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  // 2. ENVOYER L'ÉVALUATION (COMMENTAIRE + NOTE)
  const handleRatingSubmit = async () => {
    if (rating === 0) return alert("Veuillez choisir une note");
    if (!history[0]) return alert("Aucun cours à évaluer");

    setSubmitting(true);
    try {
      await axios.post(`${apiUrl}/api/evaluations/submit`, {
        logbook_id: history[0].id, // On évalue le dernier cours affiché
        note: rating,
        commentaire: comment
      });
      alert("Merci ! Votre commentaire a été enregistré.");
      setShowRatingForm(false);
      setRating(0);
      setComment('');
    } catch (err) {
      alert("Erreur lors de l'envoi de l'avis");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 font-sans pb-10 text-[#0f172a]">
      
      {/* HEADER DISCRET & CHIC */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 py-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight">
            Bonjour, <span className="text-[#6366f1] font-black">{profile?.prenom || 'lala'}</span> ! 👋
          </h1>
          <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">Portail Académique</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-100">
          <Calendar size={14} className="text-slate-400" />
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
          </span>
        </div>
      </header>

      {/* GRILLE PRINCIPALE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* CAHIER DE TEXTE */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 min-h-[300px]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 flex items-center gap-2">
                <BookOpen size={16} /> Cahier de Texte
              </h2>
              {isResponsable && (
                <button 
                  onClick={() => setShowLogbookForm(true)}
                  className="bg-[#0f172a] hover:opacity-90 text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                >
                  <FileSignature size={14} /> Nouvelle séance
                </button>
              )}
            </div>

            <div className="space-y-2">
              {loading ? (
                <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-slate-200" /></div>
              ) : history.length > 0 ? (
                history.map((item) => (
                  <div key={item.id} className="group p-4 hover:bg-slate-50 rounded-2xl transition-all flex items-center gap-4 border border-transparent hover:border-slate-100">
                    <div className={`p-2 rounded-lg ${item.est_valide ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'}`}>
                      {item.est_valide ? <CheckCircle2 size={16} /> : <Clock size={16} />}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-bold">{item.titre_cours}</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{item.chapitre_etudie}</p>
                    </div>
                    <ArrowRight size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-all" />
                  </div>
                ))
              ) : (
                <div className="py-20 text-center text-slate-300 text-xs font-medium">Aucun historique disponible.</div>
              )}
            </div>
          </div>
        </div>

        {/* ACTIONS LATÉRALES */}
        <div className="space-y-4">
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className="bg-[#6366f1]/5 p-4 rounded-2xl mb-4 text-[#6366f1]">
               <QrCode size={28} />
            </div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Émargement</h3>
            <button className="w-full bg-[#0f172a] text-white py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest hover:bg-[#1e293b] transition-all">
              Mon QR Code
            </button>
          </div>

          <div className="bg-[#f8fafc] rounded-[2rem] p-6 border border-slate-100">
            <h3 className="text-sm font-bold mb-1">Avis anonyme</h3>
            <p className="text-slate-400 text-[10px] mb-4">Aidez-nous à améliorer les cours.</p>
            <button 
              onClick={() => setShowRatingForm(true)}
              className="w-full bg-white border border-slate-200 text-[#0f172a] py-3 rounded-xl text-[11px] font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
            >
              Évaluer le cours <Star size={12} className="fill-[#6366f1] text-[#6366f1]" />
            </button>
          </div>
        </div>
      </div>

      {/* MODALE ÉVALUATION (COMMENTAIRE + NOTE) */}
      {showRatingForm && (
        <div className="fixed inset-0 bg-[#0f172a]/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-sm shadow-2xl animate-in zoom-in-95 duration-200 text-center border border-slate-100">
            <h2 className="text-lg font-bold mb-1 text-[#0f172a]">Votre avis</h2>
            <p className="text-slate-400 text-[9px] mb-6 tracking-[0.2em] uppercase font-black">Analyse Numérique</p>
            
            {/* ÉTOILES CLIQUABLES */}
            <div className="flex justify-center gap-2 mb-6">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} onClick={() => setRating(s)} className="transition-transform active:scale-90">
                  <Star 
                    size={28} 
                    className={`${s <= rating ? "text-amber-400 fill-amber-400" : "text-slate-100 fill-slate-100"} transition-colors`} 
                  />
                </button>
              ))}
            </div>

            {/* TEXTAREA POUR LE COMMENTAIRE */}
            <textarea 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full px-4 py-3 bg-[#f1f3f6] rounded-xl text-sm outline-none border-none focus:ring-1 focus:ring-[#6366f1] resize-none mb-4" 
              rows="3" 
              placeholder="Un commentaire sur la pédagogie ?"
            />

            <button 
              disabled={submitting}
              onClick={handleRatingSubmit}
              className="w-full bg-[#6366f1] text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest shadow-lg shadow-indigo-100 transition-all flex items-center justify-center gap-2"
            >
              {submitting ? <Loader2 className="animate-spin" size={16} /> : "Envoyer l'avis"}
            </button>
            <button onClick={() => setShowRatingForm(false)} className="mt-4 text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">Plus tard</button>
          </div>
        </div>
      )}

      {/* MODALE CAHIER DE TEXTE (RESPONSABLE) */}
      {showLogbookForm && (
        <div className="fixed inset-0 bg-[#0f172a]/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[2.5rem] p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200 border border-slate-100">
            <h2 className="text-lg font-bold mb-6">Nouvelle Séance</h2>
            <div className="space-y-3">
               <input type="text" placeholder="Matière" className="w-full px-4 py-3 bg-[#f1f3f6] rounded-xl text-sm outline-none border-none focus:ring-1 focus:ring-[#6366f1]" />
               <input type="text" placeholder="Chapitre" className="w-full px-4 py-3 bg-[#f1f3f6] rounded-xl text-sm outline-none border-none focus:ring-1 focus:ring-[#6366f1]" />
               <textarea rows="3" placeholder="Résumé" className="w-full px-4 py-3 bg-[#f1f3f6] rounded-xl text-sm outline-none border-none focus:ring-1 focus:ring-[#6366f1] resize-none" />
               <button className="w-full bg-[#0f172a] text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest mt-2 shadow-lg shadow-indigo-50 transition-all">
                 Valider la séance
               </button>
               <button onClick={() => setShowLogbookForm(false)} className="w-full text-[10px] font-black text-slate-300 uppercase tracking-widest pt-2">Annuler</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}