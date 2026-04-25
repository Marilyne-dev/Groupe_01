export const Button = ({ children, onClick, variant = "primary", loading = false }) => {
  const baseStyle = "px-6 py-2.5 rounded-xl font-medium transition-all duration-200 active:scale-95 disabled:opacity-50";
  const variants = {
    primary: "bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700",
    secondary: "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50",
    danger: "bg-red-500 text-white hover:bg-red-600"
  };

  return (
    <button onClick={onClick} disabled={loading} className={`${baseStyle} ${variants[variant]}`}>
      {loading ? "Chargement..." : children}
    </button>
  );
};