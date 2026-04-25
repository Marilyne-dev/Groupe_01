import { Users, BookOpen, AlertTriangle, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="animate-in fade-in duration-700 max-w-5xl">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-[#0F172A] tracking-tight drop-shadow-sm">Vue d'ensemble</h1>
        <p className="text-indigo-800 font-bold text-[10px] uppercase tracking-[0.2em] mt-1">
          PORTAIL ADMINISTRATION
        </p>
      </header>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white/40 backdrop-blur-xl rounded-[2rem] p-6 border border-white/60 shadow-xl shadow-indigo-900/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/60 text-blue-600 p-3 rounded-xl shadow-sm"><Users size={20} /></div>
            <p className="text-[10px] font-black text-indigo-900/50 uppercase tracking-widest">Étudiants Actifs</p>
          </div>
          <h3 className="text-4xl font-black text-[#0F172A]">1,250</h3>
          <p className="text-emerald-600 text-[10px] font-black mt-3 bg-emerald-500/10 inline-flex items-center gap-1 px-2 py-1 rounded-md"><TrendingUp size={12}/> +12 ce mois</p>
        </div>

        <div className="bg-white/40 backdrop-blur-xl rounded-[2rem] p-6 border border-white/60 shadow-xl shadow-indigo-900/5">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/60 text-indigo-600 p-3 rounded-xl shadow-sm"><BookOpen size={20} /></div>
            <p className="text-[10px] font-black text-indigo-900/50 uppercase tracking-widest">Cours Ouverts</p>
          </div>
          <h3 className="text-4xl font-black text-[#0F172A]">45</h3>
          <p className="text-indigo-900/60 text-[10px] font-black mt-3 uppercase tracking-wider">Semestre 2</p>
        </div>

        <div className="bg-[#0F172A]/80 backdrop-blur-xl rounded-[2rem] p-6 border border-white/10 shadow-xl text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/10 text-indigo-400 p-3 rounded-xl"><TrendingUp size={20} /></div>
            <p className="text-[10px] font-black text-indigo-200/70 uppercase tracking-widest">Taux de présence</p>
          </div>
          <h3 className="text-4xl font-black text-white drop-shadow-md">88%</h3>
          <div className="w-full h-2 bg-black/40 rounded-full mt-4 overflow-hidden shadow-inner">
             <div className="h-full bg-indigo-400 w-[88%] rounded-full shadow-[0_0_10px_rgba(129,140,248,0.5)]"></div>
          </div>
        </div>
      </div>

      {/* Alertes */}
      <div className="bg-white/40 backdrop-blur-xl rounded-[2rem] p-8 border border-white/60 shadow-xl shadow-indigo-900/5">
         <h3 className="text-sm font-black text-[#0F172A] uppercase mb-6 flex items-center gap-2">
           <AlertTriangle size={18} className="text-amber-500 drop-shadow-sm"/> Alertes & Notifications
         </h3>
         <div className="space-y-4">
            <div className="p-4 border border-rose-200/50 bg-rose-50/50 backdrop-blur-sm rounded-2xl flex justify-between items-center shadow-sm">
              <div>
                <p className="font-bold text-rose-900 text-sm drop-shadow-sm">Absences critiques</p>
                <p className="text-xs text-rose-700/80 mt-1 font-medium">3 étudiants ont dépassé le quota d'absences en "Génie Logiciel".</p>
              </div>
              <button className="bg-white/80 text-rose-600 px-4 py-2 rounded-xl text-xs font-black shadow-sm hover:bg-white transition-all">Détails</button>
            </div>
         </div>
      </div>
    </div>
  );
}