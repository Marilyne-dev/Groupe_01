import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import { LayoutDashboard, QrCode, ScanLine, GraduationCap, LogOut } from 'lucide-react'

import AuthPage from './pages/AuthPage' 
import Dashboard from './pages/etudiant/Dashboard'
import QRCodeView from './pages/etudiant/QRCodeView'
import ScannerView from './pages/etudiant/responsable/ScannerView'

function App() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Écouteur unique
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("Événement Auth:", event); // Pour débugger dans la console
      
      if (session?.user) {
        setUser(session.user)
        await fetchProfile(session.user.id)
      } else {
        setUser(null)
        setProfile(null)
        setLoading(false) // On arrête le chargement s'il n'y a pas d'utilisateur
      }
    })

    return () => subscription.unsubscribe()
  }, [])

const fetchProfile = async (userId) => {
    console.log("-> Début fetchProfile pour:", userId);
    try {
      // 1. Requête Supabase simplifiée (sans la jointure sur classes pour l'instant)
      const requestPromise = supabase
        .from('profiles')
        .select('*') 
        .eq('id', userId)
        .maybeSingle();

      // 2. On crée un "chronomètre" qui explosera après 10 secondes
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("La requête a mis trop de temps (Timeout de 10s). Supabase ne répond pas.")), 10000)
      );

      // 3. On fait la course entre Supabase et le chronomètre
      const { data, error } = await Promise.race([requestPromise, timeoutPromise]);

      console.log("-> Réponse Supabase reçue avec succès :", data);

      if (error) throw error;
      setProfile(data);

    } catch (err) {
      // Si on voit ce message au bout de 10s, c'est la preuve d'un blocage réseau ou serveur
      console.error("-> ❌ Erreur critique récupération profil:", err.message);
    } finally {
      console.log("-> ✅ Fin de fetchProfile, arrêt de l'écran de chargement.");
      setLoading(false);
    }
  }


  const handleLogout = async () => {
    setLoading(true)
    await supabase.auth.signOut()
    window.location.reload()
  }

  // --- RENDU DU SPINNER ---
  if (loading) {
    console.log("App - user:", user);
console.log("App - profile:", profile);
console.log("App - loading:", loading);
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-blue-100 flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          {/* Un spinner plus chic */}
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
          </div>
          <p className="text-indigo-900/50 font-black text-[10px] uppercase tracking-[0.3em] animate-pulse">Initialisation EduTrack</p>
        </div>
      </div>
    )
  }

  // Avant :
  // if (!user) return <AuthPage onLoginSuccess={(userData) => setUser(userData)} />

  // APRÈS (remplacez par ça) :
  if (!user) {
    return <AuthPage />
  }
  
  return (
    <div className="min-h-screen w-full flex font-sans overflow-hidden bg-gradient-to-br from-slate-100 via-indigo-50 to-blue-100">
      
      {/* SIDEBAR COMPACTE & GLASSY */}
      <aside className="w-64 bg-[#0F172A]/95 backdrop-blur-xl text-white flex flex-col h-screen sticky top-0 border-r border-white/10">
        <div className="p-8 flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-xl shadow-lg">
            <GraduationCap size={20} />
          </div>
          <span className="text-lg font-black tracking-tighter italic">EduTrack</span>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <NavItem active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} icon={<LayoutDashboard size={18} />} label="Tableau de Bord" />
          <NavItem active={activeTab === 'my-qr'} onClick={() => setActiveTab('my-qr')} icon={<QrCode size={18} />} label="Mon QR Code" />
          {profile?.role === 'responsable' && (
            <NavItem active={activeTab === 'scanner'} onClick={() => setActiveTab('scanner')} icon={<ScanLine size={18} />} label="Scanner" />
          )}
        </nav>

        {/* Pied de Sidebar */}
        <div className="p-4 m-4 bg-white/5 rounded-2xl border border-white/5 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-black text-xs">
              {profile?.prenom?.[0] || user.email[0].toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-bold truncate">{profile?.prenom || 'Utilisateur'}</p>
              <p className="text-[8px] text-indigo-400 font-black uppercase tracking-widest">{profile?.role || 'Vérification...'}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="w-full py-2 text-[9px] text-rose-400 font-black border border-rose-400/20 rounded-xl hover:bg-rose-400/10 transition-all uppercase">
            Déconnexion
          </button>
        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main className="flex-1 p-8 h-screen overflow-y-auto">
         <div className="max-w-5xl mx-auto">
            {activeTab === 'dashboard' && <Dashboard profile={profile} user={user} />}
            {activeTab === 'my-qr' && <QRCodeView user={user} profile={profile} />}
            {activeTab === 'scanner' && profile?.role === 'responsable' && <ScannerView profile={profile} />}
         </div>
      </main>
    </div>
  )
}

function NavItem({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' : 'text-slate-500 hover:bg-white/5 hover:text-white'}`}>
      {icon} <span className="text-xs">{label}</span>
    </button>
  )
}

export default App