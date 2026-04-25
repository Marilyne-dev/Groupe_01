import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { GraduationCap, User, Mail, Lock, School, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Signup({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({ nom: '', prenom: '', email: '', password: '', classe_id: '' });
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    async function fetchClasses() {
      const { data, error } = await supabase.from('classes').select('*');
      if (error) console.error("Erreur:", error);
      else setClasses(data || []);
    }
    fetchClasses();
  }, []);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: formData.email,
      password: formData.password,
    });

    if (authError) alert(authError.message);
    else if (authData.user) {
      await supabase.from('profiles').insert([{
        id: authData.user.id, nom: formData.nom, prenom: formData.prenom,
        classe_id: formData.classe_id, role: 'etudiant'
      }]);
      setSuccess(true);
    }
    setLoading(false);
  };

  if (success) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="bg-white p-12 rounded-[3rem] shadow-2xl text-center max-w-md border border-slate-100">
        <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={40} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">Vérifie tes mails !</h2>
        <p className="text-slate-500 mb-8 font-medium">Lien de confirmation envoyé à {formData.email}.</p>
        <button onClick={onSwitchToLogin} className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all">Retour à la connexion</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex items-center justify-center p-4 sm:p-10 font-sans">
      <div className="w-full max-w-5xl bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col md:flex-row border border-white">
        {/* Côté Visuel */}
        <div className="md:w-1/2 bg-[#1e293b] p-12 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="bg-indigo-500 w-12 h-12 rounded-xl flex items-center justify-center mb-8 shadow-lg shadow-indigo-500/30">
              <GraduationCap size={28} />
            </div>
            <h2 className="text-4xl font-black leading-tight">Digitalisez votre avenir académique.</h2>
            <p className="text-slate-400 mt-6 text-lg font-medium">Rejoignez EduTrack pour un suivi simplifié et transparent de votre parcours.</p>
          </div>
          <div className="mt-12 relative z-10 bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-sm">
             <p className="text-sm font-bold text-indigo-300">ÉTUDIANT</p>
             <p className="text-xs text-slate-300 mt-1">Accès au QR Code, progression et notes pédagogiques.</p>
          </div>
        </div>

        {/* Côté Formulaire */}
        <div className="md:w-1/2 p-10 sm:p-16">
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Inscription</h1>
            <p className="text-slate-400 font-bold mt-1">Créez votre compte en 1 minute.</p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div className="flex gap-4">
              <input type="text" placeholder="Prénom" className="w-1/2 px-6 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-medium" onChange={e => setFormData({...formData, prenom: e.target.value})} required />
              <input type="text" placeholder="Nom" className="w-1/2 px-6 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-medium" onChange={e => setFormData({...formData, nom: e.target.value})} required />
            </div>
            <input type="email" placeholder="Email institutionnel" className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-medium" onChange={e => setFormData({...formData, email: e.target.value})} required />
            
            <div className="relative">
              <select className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-medium appearance-none" onChange={e => setFormData({...formData, classe_id: e.target.value})} required>
                <option value="">Choisir ma classe</option>
                {classes.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
              </select>
              <School className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 pointer-events-none" size={20} />
            </div>

            <input type="password" placeholder="Mot de passe" className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500 font-medium" onChange={e => setFormData({...formData, password: e.target.value})} required />

            <button type="submit" disabled={loading} className="w-full bg-[#1e293b] text-white py-5 rounded-[1.5rem] font-bold text-lg hover:bg-indigo-600 transition-all flex items-center justify-center gap-3 mt-4 shadow-xl shadow-slate-200">
              {loading ? "Création..." : <>S'inscrire <ArrowRight size={20}/></>}
            </button>
          </form>

          <p className="text-center mt-8 text-slate-400 font-bold">
            Déjà inscrit ? <button onClick={onSwitchToLogin} className="text-indigo-600">Se connecter</button>
          </p>
        </div>
      </div>
    </div>
  );
}