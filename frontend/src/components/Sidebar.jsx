import { LayoutDashboard, BookOpen, QrCode, ScanLine, User, LogOut } from 'lucide-react';

export default function Sidebar({ profile, activeTab, setActiveTab, onLogout }) {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de Bord', icon: LayoutDashboard, roles: ['etudiant', 'responsable', 'enseignant', 'admin'] },
    { id: 'logbook', label: 'Cahier de Texte', icon: BookOpen, roles: ['etudiant', 'responsable', 'enseignant'] },
    { id: 'my-qr', label: 'Mon QR Code', icon: QrCode, roles: ['etudiant', 'responsable'] },
    // Ce bouton n'apparaît QUE pour les responsables
    { id: 'scanner', label: 'Scanner la Classe', icon: ScanLine, roles: ['responsable'] },
  ];

  return (
    <aside className="w-72 bg-[#0F172A] text-white flex flex-col h-screen sticky top-0">
      <div className="p-8 flex items-center gap-3">
        <div className="bg-indigo-500 p-2 rounded-xl">
          <LayoutDashboard size={24} />
        </div>
        <span className="text-xl font-black tracking-tight">EduTrack</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          if (item.roles.includes(profile?.role)) {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 px-4 py-4 rounded-2xl transition-all ${
                  activeTab === item.id 
                  ? 'bg-indigo-600 shadow-lg shadow-indigo-500/20 text-white' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={22} />
                <span className="font-bold">{item.label}</span>
              </button>
            );
          }
          return null;
        })}
      </nav>

      <div className="p-6 bg-white/5 m-4 rounded-3xl border border-white/5">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center font-bold">
            {profile?.prenom[0]}{profile?.nom[0]}
          </div>
          <div>
            <p className="text-sm font-bold truncate">{profile?.prenom} {profile?.nom}</p>
            <p className="text-xs text-indigo-400 font-medium uppercase tracking-widest">{profile?.role}</p>
          </div>
        </div>
        <button onClick={onLogout} className="w-full flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors text-sm font-bold">
          <LogOut size={18} /> Déconnexion
        </button>
      </div>
    </aside>
  );
}