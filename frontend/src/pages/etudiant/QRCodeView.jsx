import { QRCodeSVG } from 'qrcode.react';

export default function QRCodeView({ user, profile }) {
  return (
    <div className="max-w-md mx-auto bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-50 text-center mt-10">
      <h2 className="text-2xl font-black text-slate-900 mb-2">Mon QR Code</h2>
      <p className="text-slate-500 mb-8 font-medium">Présentez ce code pour valider votre présence</p>
      
      <div className="bg-slate-50 p-6 rounded-[2rem] inline-block mb-8 border-4 border-indigo-50">
        <QRCodeSVG value={user?.id} size={250} fgColor="#0F172A" />
      </div>

      <div className="bg-indigo-600 p-6 rounded-2xl text-white">
        <p className="text-sm opacity-80 uppercase font-bold tracking-widest mb-1">Identifiant Unique</p>
        <p className="font-mono text-lg">{user?.id.substring(0, 18)}...</p>
      </div>
    </div>
  );
}