import { useEffect, useState } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { ScanLine, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function ScannerView({ profile }) {
  const [sessions, setSessions] = useState([]);
  const [selectedSession, setSelectedSession] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const apiUrl = import.meta.env.VITE_API_URL;

  // 1. Charger les séances de cours depuis Laravel au démarrage
  useEffect(() => {
    axios.get('http://localhost:8000/api/sessions/active')
      .then(res => setSessions(res.data))
      .catch(err => console.error("Erreur chargement sessions", err));
  }, []);

  // 2. Initialiser le scanner quand une session est choisie
  useEffect(() => {
    if (!selectedSession) return;

    const scanner = new Html5QrcodeScanner('reader', {
      fps: 10,
      qrbox: { width: 250, height: 250 },
    });

    scanner.render(onScanSuccess, onScanError);

    async function onScanSuccess(decodedText) {
      // decodedText contient l'UUID de l'étudiant
      scanner.clear(); // Arrêter le scan temporairement
      sendScanToBackend(decodedText);
    }

    function onScanError(err) {
      // On ignore les erreurs de lecture silencieuses
    }

    return () => scanner.clear(); // Nettoyer quand on quitte la page
  }, [selectedSession]);

  // 3. Envoyer le scan à Laravel
  const sendScanToBackend = async (studentId) => {
    setLoading(true);
    try {
        
      const response = await axios.post(`${apiUrl}/api/attendance/scan`, {

        etudiant_id: studentId,
        scanne_par_id: profile.id, // ID du délégué
        logbook_id: selectedSession
      });
      setScanResult({ success: true, message: response.data.message });
    } catch (err) {
      setScanResult({ success: false, message: err.response?.data?.message || "Erreur de scan" });
    }
    setLoading(false);
    
    // Réinitialiser le scanner après 3 secondes pour le prochain étudiant
    setTimeout(() => {
      setScanResult(null);
      window.location.reload(); // Moyen simple de relancer le scanner
    }, 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="text-center">
        <h2 className="text-3xl font-black text-slate-900">Scanner de Classe</h2>
        <p className="text-slate-500 font-medium">Validez la présence des étudiants en temps réel</p>
      </header>

      {/* Étape 1 : Choisir le cours */}
      {!selectedSession && (
        <div className="bg-white rounded-[2.5rem] p-10 shadow-xl border border-slate-100 text-center">
          <h3 className="text-xl font-bold mb-6">Quel cours scannez-vous ?</h3>
          <div className="grid gap-4">
            {sessions.map(s => (
              <button 
                key={s.id}
                onClick={() => setSelectedSession(s.id)}
                className="w-full p-6 text-left bg-slate-50 hover:bg-indigo-50 border border-slate-100 hover:border-indigo-200 rounded-3xl transition-all group"
              >
                <p className="font-black text-slate-900 group-hover:text-indigo-600">{s.titre_cours}</p>
                <p className="text-sm text-slate-500">{s.chapitre_etudie}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Étape 2 : Le Scanner */}
      {selectedSession && (
        <div className="space-y-6">
          <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white relative">
            <div id="reader" className="w-full"></div>
            
            {/* Overlay de chargement ou résultat */}
            {loading && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-20">
                <Loader2 className="animate-spin text-indigo-600" size={48} />
              </div>
            )}

            {scanResult && (
              <div className={`absolute inset-0 flex flex-col items-center justify-center z-30 p-8 text-center animate-in zoom-in duration-300 ${scanResult.success ? 'bg-green-500' : 'bg-red-500'} text-white`}>
                {scanResult.success ? <CheckCircle size={80} /> : <AlertCircle size={80} />}
                <h3 className="text-2xl font-black mt-4">{scanResult.message}</h3>
                <p className="mt-2 opacity-80">Préparation du prochain scan...</p>
              </div>
            )}
          </div>
          
          <button 
            onClick={() => setSelectedSession('')}
            className="w-full py-4 text-slate-500 font-bold hover:text-slate-800 transition-colors"
          >
            Changer de cours
          </button>
        </div>
      )}
    </div>
  );
}