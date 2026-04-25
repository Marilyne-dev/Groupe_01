import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { GraduationCap, Mail, Lock, School, ArrowRight, ShieldCheck, Repeat } from 'lucide-react';

const IMAGES = [
  { url: '/slide1.jpg', color: 'from-orange-200 via-slate-100 to-indigo-200' }, 
  { url: '/slide2.jpg', color: 'from-blue-200 via-slate-100 to-emerald-100' },
  { url: '/slide3.jpg', color: 'from-purple-200 via-slate-100 to-pink-100' },
  { url: '/slide4.jpg', color: 'from-amber-100 via-slate-50 to-orange-200' },
  { url: '/slide5.jpg', color: 'from-indigo-200 via-slate-100 to-blue-300' }
];

export default function AuthPage({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ nom: '', prenom: '', email: '', password: '', classe_id: '' });
  const [needsEmailConf, setNeedsEmailConf] = useState(false);

  // 1. Carrousel (Changement toutes les 2 min)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % IMAGES.length);
    }, 120000); // 120 000ms = 2 minutes
    return () => clearInterval(timer);
  }, []);

  // 2. Charger les classes
  useEffect(() => {
    async function fetchClasses() {
      const { data } = await supabase.from('classes').select('*');
      setClasses(data || []);
    }
    fetchClasses();
  }, []);

const handleSubmit = async (e) => {
 e.preventDefault();
    setLoading(true);
    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.email, password: formData.password,
      });
      if (error) alert(error.message);
    } else {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email, password: formData.password,
    });
    if (authError) alert(authError.message);
    else {
      // Message de succès pour l'email
      setNeedsEmailConf(true); 
    }
  }
  setLoading(false);
};

if (needsEmailConf) {
  return (
    <div className="text-center p-8 animate-in zoom-in">
      <div className="bg-indigo-100 text-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
        <Mail size={32} />
      </div>
      <h2 className="text-xl font-black text-slate-900">Vérifiez vos emails</h2>
      <p className="text-sm text-slate-500 mt-4 leading-relaxed">
        Un lien de confirmation a été envoyé à <b>{formData.email}</b>.<br/>
        Veuillez cliquer dessus pour activer votre compte.
      </p>
      <button onClick={() => setNeedsEmailConf(false)} className="mt-8 text-indigo-600 font-bold text-sm">
        Retour à la connexion
      </button>
    </div>
  );
}

  return (
    <div className={`relative h-screen w-full flex items-center justify-center overflow-hidden transition-all duration-[2000ms] bg-gradient-to-br ${IMAGES[currentImage].color}`}>
      
      {/* EFFET DE LUMIÈRE DYNAMIQUE */}
      <div className="absolute inset-0 z-0 opacity-50 blur-[100px]">
        <div className="absolute top-1/4 left-1/3 w-72 h-72 bg-white/40 rounded-full animate-pulse" />
      </div>

      {/* CARTE CENTRALE (Taille ajustée pour éviter le scroll) */}
      <div className={`relative z-10 w-full max-w-4xl h-[520px] flex ${isFlipped ? 'flex-row-reverse' : 'flex-row'} bg-white/30 backdrop-blur-xl rounded-[3rem] shadow-2xl transition-all duration-700 border border-white/60 overflow-hidden m-6`}>
        
        {/* BOUTON SWAP AU CENTRE */}
        <button 
          type="button"
          onClick={() => setIsFlipped(!isFlipped)}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white/90 backdrop-blur-md shadow-xl border border-white p-3 rounded-full text-indigo-600 hover:scale-110 active:rotate-180 transition-all duration-500"
        >
          <Repeat size={20} />
        </button>

        {/* SECTION IMAGE (AGRANDIE À 58%) */}
        <div className="hidden md:block w-[58%] relative h-full overflow-hidden">
          {IMAGES.map((img, index) => (
            <img
              key={index}
              src={img.url}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out ${index === currentImage ? 'opacity-100' : 'opacity-0'}`}
              alt="Campus"
            />
          ))}
          <div className="absolute inset-0 bg-black/10" />
          <div className="absolute bottom-8 left-8 right-8 text-white z-10">
            <div className="bg-black/30 backdrop-blur-md p-5 rounded-3xl border border-white/10 text-center shadow-2xl">
              <h2 className="text-2xl font-black tracking-tight uppercase italic">EduTrack</h2>
              <p className="text-[11px] font-bold opacity-90 uppercase tracking-[0.3em] mt-1 text-indigo-200">Portail Académique Sécurisé</p>
            </div>
          </div>
        </div>

        {/* SECTION FORMULAIRE (COMPACTE À 42%) */}
        <div className="w-full md:w-[42%] h-full flex flex-col justify-center px-10 py-6 relative">
          
          <div className="text-center mb-6">
            <div className="inline-flex bg-indigo-600 p-3 rounded-2xl mb-4 shadow-lg shadow-indigo-200">
              <GraduationCap className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-black text-slate-900 uppercase tracking-tight">
              {isLogin ? 'Authentification' : 'Créer un profil'}
            </h1>
          </div>

          {/* Toggle Tab */}
          <div className="flex bg-black/5 p-1 rounded-2xl mb-6 w-full max-w-[280px] mx-auto">
            <button onClick={() => setIsLogin(true)} className={`flex-1 py-2 rounded-xl text-[10px] font-black transition-all ${isLogin ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>CONNEXION</button>
            <button onClick={() => setIsLogin(false)} className={`flex-1 py-2 rounded-lg text-[10px] font-black transition-all ${!isLogin ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}>INSCRIPTION</button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 w-full max-w-[320px] mx-auto">
            {!isLogin && (
              <div className="flex gap-2">
                <input type="text" placeholder="Prénom" required className="w-1/2 px-4 py-2.5 bg-white/70 border border-white/50 rounded-xl outline-none focus:bg-white transition-all text-xs font-bold shadow-sm" onChange={e => setFormData({...formData, prenom: e.target.value})} />
                <input type="text" placeholder="Nom" required className="w-1/2 px-4 py-2.5 bg-white/70 border border-white/50 rounded-xl outline-none focus:bg-white transition-all text-xs font-bold shadow-sm" onChange={e => setFormData({...formData, nom: e.target.value})} />
              </div>
            )}

            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="email" placeholder="Email universitaire" required className="w-full pl-10 pr-4 py-2.5 bg-white/70 border border-white/50 rounded-xl outline-none focus:bg-white transition-all text-xs font-bold shadow-sm" onChange={e => setFormData({...formData, email: e.target.value})} />
            </div>

            {!isLogin && (
              <div className="relative">
                <School className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <select required className="w-full pl-10 pr-4 py-2.5 bg-white/70 border border-white/50 rounded-xl outline-none focus:bg-white transition-all text-xs font-bold appearance-none shadow-sm cursor-pointer" onChange={e => setFormData({...formData, classe_id: e.target.value})}>
                  <option value="">Ma classe</option>
                  {classes.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
                </select>
              </div>
            )}

            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input type="password" placeholder="Mot de passe" required className="w-full pl-10 pr-4 py-2.5 bg-white/70 border border-white/50 rounded-xl outline-none focus:bg-white transition-all text-xs font-bold shadow-sm" onChange={e => setFormData({...formData, password: e.target.value})} />
            </div>

            <button type="submit" disabled={loading} className="w-full bg-[#0F172A] text-white py-4 rounded-2xl font-black text-[11px] tracking-[0.2em] hover:bg-indigo-600 transition-all mt-4 shadow-xl flex items-center justify-center gap-2 uppercase active:scale-95">
              {loading ? "Chargement..." : isLogin ? "Se connecter" : "Valider l'inscription"}
              <ArrowRight size={16} />
            </button>
          </form>

          <div className="mt-8 flex items-center justify-center gap-1.5 text-slate-500 font-bold text-[9px] tracking-widest uppercase">
            <ShieldCheck size={12} className="text-indigo-500" /> Sécurité EduTrack
          </div>
        </div>
      </div>
    </div>
  );
}