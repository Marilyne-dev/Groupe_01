import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Icon from '../components/Icon';
import AuthLayout, { IllustrationEtudiant } from '../components/AuthLayout';

const ROLE = {
    titre: 'Espace Étudiant',
    description: 'Suivez vos cours, gérez vos présences par QR code et évaluez vos enseignements anonymement.',
    features: [
        { icon: 'book-open',      label: 'Mes cours'          },
        { icon: 'qr-code',        label: 'Présence QR'        },
        { icon: 'star',           label: 'Évaluation anonyme' },
        { icon: 'graduation-cap', label: 'Suivi académique'   },
    ],
};

function StudentAuth() {
    const [isLogin, setIsLogin]   = useState(true);
    const [showPwd, setShowPwd]   = useState(false);
    const [form, setForm]         = useState({ nom_complet:'', email:'', mot_de_passe:'', matricule:'' });
    const [erreur, setErreur]     = useState('');
    const [success, setSuccess]   = useState('');
    const [loading, setLoading]   = useState(false);
    const navigate = useNavigate();

    const ch = e => setForm({ ...form, [e.target.name]: e.target.value });

    async function handleLogin(e) {
        e.preventDefault();
        setLoading(true); setErreur(''); setSuccess('');
        try {
            const res = await api.post('/etudiant/login', { email: form.email, mot_de_passe: form.mot_de_passe });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.utilisateur));
            setSuccess('Connexion réussie. Redirection…');
            setTimeout(() => navigate('/etudiant/dashboard'), 800);
        } catch (err) {
            setErreur(err.response?.data?.erreur || 'Email ou mot de passe incorrect.');
        } finally { setLoading(false); }
    }

    async function handleRegister(e) {
        e.preventDefault();
        setLoading(true); setErreur(''); setSuccess('');
        try {
            await api.post('/etudiant/register', form);
            setSuccess("Inscription réussie. En attente de validation par l'administrateur.");
            setForm({ nom_complet:'', email:'', mot_de_passe:'', matricule:'' });
            setTimeout(() => setIsLogin(true), 2800);
        } catch (err) {
            const msg = err.response?.data?.errors
                ? Object.values(err.response.data.errors).flat().join(', ')
                : err.response?.data?.erreur || "Erreur lors de l'inscription.";
            setErreur(msg);
        } finally { setLoading(false); }
    }

    const switchMode = v => { setIsLogin(v); setErreur(''); setSuccess(''); };

    return (
        <AuthLayout
            gradientFrom="#064e3b"
            gradientTo="#059669"
            illustration={<IllustrationEtudiant />}
            role={ROLE}
        >
            <div style={{ marginBottom: 24 }}>
                <span style={badge('#d1fae5', '#065f46')}>
                    <Icon name="graduation-cap" size={12} /> ÉTUDIANT
                </span>
                <h1 style={h1}>{isLogin ? 'Bon retour !' : 'Créer un compte'}</h1>
                <p style={sub}>{isLogin ? 'Connectez-vous à votre espace étudiant.' : 'Inscrivez-vous pour accéder à la plateforme.'}</p>
            </div>

            {/* Tabs */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', background:'#f1f5f9', borderRadius:12, padding:4, marginBottom:20, gap:4 }}>
                {[{l:'Connexion', v:true}, {l:'Inscription', v:false}].map(t => (
                    <button key={t.l} onClick={() => switchMode(t.v)}
                        style={{ padding:'10px', borderRadius:9, border:'none', background: isLogin===t.v ? '#fff' : 'transparent', color: isLogin===t.v ? '#0f172a' : '#64748b', fontWeight:700, fontSize:13, cursor:'pointer', boxShadow: isLogin===t.v ? '0 1px 4px rgba(0,0,0,0.08)' : 'none', transition:'all .2s' }}>
                        {t.l}
                    </button>
                ))}
            </div>

            {erreur  && <Alert type="error"   text={erreur}  />}
            {success && <Alert type="success" text={success} />}

            {isLogin ? (
                <form onSubmit={handleLogin} style={{ display:'flex', flexDirection:'column', gap:15 }}>
                    <Field label="Email">
                        <input type="email" name="email" value={form.email} onChange={ch}
                            placeholder="vous@exemple.com" required autoFocus style={inp} />
                    </Field>
                    <Field label="Mot de passe">
                        <div style={{ position:'relative' }}>
                            <input type={showPwd ? 'text' : 'password'} name="mot_de_passe" value={form.mot_de_passe} onChange={ch}
                                placeholder="Votre mot de passe" required style={{ ...inp, paddingRight:44 }} />
                            <EyeBtn show={showPwd} toggle={() => setShowPwd(v => !v)} />
                        </div>
                    </Field>
                    <SubmitBtn loading={loading} label="Se connecter" bg="#065f46" />
                </form>
            ) : (
                <form onSubmit={handleRegister} style={{ display:'flex', flexDirection:'column', gap:13 }}>
                    <Field label="Nom complet">
                        <input type="text" name="nom_complet" value={form.nom_complet} onChange={ch}
                            placeholder="Prénom Nom" required autoFocus style={inp} />
                    </Field>
                    <Field label="Email">
                        <input type="email" name="email" value={form.email} onChange={ch}
                            placeholder="vous@exemple.com" required style={inp} />
                    </Field>
                    <Field label="Matricule">
                        <input type="text" name="matricule" value={form.matricule} onChange={ch}
                            placeholder="Votre numéro matricule" required style={inp} />
                    </Field>
                    <Field label="Mot de passe">
                        <div style={{ position:'relative' }}>
                            <input type={showPwd ? 'text' : 'password'} name="mot_de_passe" value={form.mot_de_passe} onChange={ch}
                                placeholder="Min. 6 caractères" required minLength={6} style={{ ...inp, paddingRight:44 }} />
                            <EyeBtn show={showPwd} toggle={() => setShowPwd(v => !v)} />
                        </div>
                    </Field>
                    <div style={{ display:'flex', gap:8, background:'#f0fdf4', borderRadius:10, padding:'9px 12px', border:'1px solid #bbf7d0' }}>
                        <Icon name="info" size={13} style={{ color:'#16a34a', flexShrink:0, marginTop:1 }} />
                        <p style={{ margin:0, fontSize:12, color:'#15803d', lineHeight:1.5 }}>
                            Votre compte sera validé par l'administrateur avant le premier accès.
                        </p>
                    </div>
                    <SubmitBtn loading={loading} label="Créer mon compte" bg="#065f46" />
                </form>
            )}
        </AuthLayout>
    );
}

export default StudentAuth;

function Field({ label, children }) {
    return (
        <div>
            <label style={{ display:'block', marginBottom:6, fontSize:13, fontWeight:600, color:'#374151' }}>{label}</label>
            {children}
        </div>
    );
}
function EyeBtn({ show, toggle }) {
    return (
        <button type="button" onClick={toggle}
            style={{ position:'absolute', right:12, top:'50%', transform:'translateY(-50%)', background:'none', border:'none', cursor:'pointer', color:'#94a3b8', display:'flex', padding:4 }}>
            <Icon name={show ? 'eye-off' : 'eye'} size={18} />
        </button>
    );
}
function Alert({ type, text }) {
    const err = type === 'error';
    return (
        <div style={{ display:'flex', gap:8, background: err ? '#fef2f2' : '#f0fdf4', border:`1px solid ${err ? '#fecaca' : '#bbf7d0'}`, borderRadius:10, padding:'10px 14px', marginBottom:12 }}>
            <Icon name={err ? 'x-circle' : 'check-circle'} size={15} style={{ color: err ? '#dc2626' : '#16a34a', flexShrink:0, marginTop:1 }} />
            <p style={{ margin:0, fontSize:13, color: err ? '#dc2626' : '#16a34a', fontWeight:500 }}>{text}</p>
        </div>
    );
}
function SubmitBtn({ loading, label, bg }) {
    return (
        <button type="submit" disabled={loading}
            style={{ width:'100%', padding:13, borderRadius:12, border:'none', background: loading ? '#94a3b8' : bg, color:'#fff', fontWeight:700, fontSize:15, cursor: loading ? 'not-allowed' : 'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:8, marginTop:4 }}>
            {loading && <Spinner />}
            {loading ? 'Chargement…' : label}
        </button>
    );
}
function Spinner() {
    return (
        <>
            <div style={{ width:16, height:16, border:'2px solid rgba(255,255,255,0.35)', borderTopColor:'#fff', borderRadius:'50%', animation:'_spin .7s linear infinite' }} />
            <style>{`@keyframes _spin{to{transform:rotate(360deg)}}`}</style>
        </>
    );
}
const badge = (bg, color) => ({ display:'inline-flex', alignItems:'center', gap:6, background:bg, color, padding:'4px 14px', borderRadius:999, fontSize:12, fontWeight:700, marginBottom:14 });
const h1  = { margin:'0 0 6px', fontSize:26, fontWeight:800, color:'#0f172a', letterSpacing:'-0.5px' };
const sub = { margin:0, color:'#64748b', fontSize:14 };
const inp = { width:'100%', padding:'11px 14px', borderRadius:11, border:'1.5px solid #e2e8f0', fontSize:14, outline:'none', color:'#1e293b', background:'#f8fafc', boxSizing:'border-box', fontFamily:'inherit' };
