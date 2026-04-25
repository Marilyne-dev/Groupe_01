import { QRCodeSVG } from 'qrcode.react';

export const StudentQR = ({ userId, name }) => {
  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-3xl shadow-xl border border-slate-100">
      <div className="bg-indigo-50 p-4 rounded-2xl mb-4">
        {/* Le QR Code contient l'ID unique de l'étudiant */}
        <QRCodeSVG value={userId} size={200} className="rounded-lg" fgColor="#4f46e5" />
      </div>
      <h3 className="text-xl font-bold text-slate-800">{name}</h3>
      <p className="text-slate-500 text-sm">Présentez ce code au délégué pour l'émargement</p>
    </div>
  );
};