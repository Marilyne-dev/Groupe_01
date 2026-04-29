import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Layout from '../components/Layout';
import Icon from '../components/Icon';
import { LoadingScreen, useAuth, StatCard, Empty } from '../components/Common';
import { studentMenu } from '../utils/menus';

function StudentDashboard() {
    const { user, ready } = useAuth(['etudiant', 'delegue'], '/etudiant/login');
    const [cours, setCours] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!ready) return;
        const fetchCours = async () => {
            try {
                const res = await api.get('/etudiant/cours');
                setCours(res.data);
            } catch (e) { console.error(e); }
            finally { setLoading(false); }
        };
        fetchCours();
    }, [ready]);

    if (!ready || loading) return <LoadingScreen text="Chargement de votre espace..." />;

    const isDelegue = user?.role === 'delegue';
    const coursValides = cours.filter(c => c.statut === 'valide');
    const coursRecents = coursValides.slice(0, 5);

    // Stats : matieres distinctes
    const matieresMap = new Map();
    coursValides.forEach(c => {
        if (c.matiere?.id) matieresMap.set(c.matiere.id, c.matiere);
    });
    const nbMatieres = matieresMap.size;

    return (
        <Layout
            user={user}
            role={user?.role}
            menuItems={studentMenu(isDelegue)}
            title={isDelegue ? 'Espace Delegue' : 'Mon espace etudiant'}
            subtitle={`Bienvenue, ${user?.nom_complet}`}
            actions={isDelegue ? (
                <span className="pill pill-accent" style={{ padding: '6px 14px' }}>
                    <Icon name="user-shield" size={12} />
                    Delegue de classe
                </span>
            ) : null}
        >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

                {/* ── Ligne 1 : Banner + Sidebar ── */}
                <div className="et-row1" style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
                    {/* Colonne principale */}
                    <div className="et-main-col" style={{ flex: '1 1 60%', display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
                        {/* Banner */}
                        <div className="et-banner" style={{
                            position: 'relative', overflow: 'hidden',
                            background: 'linear-gradient(135deg, var(--info) 0%, var(--primary) 100%)',
                            borderRadius: 'var(--radius-xl)', padding: '36px 40px', color: '#fff',
                            boxShadow: 'var(--shadow-glow-primary)'
                        }}>
                            <h2 style={{ fontSize: 28, margin: '0 0 12px', fontFamily: 'var(--font-display)', zIndex: 2, position: 'relative' }}>
                                Bonjour {user?.nom_complet?.split(' ')[0] || 'Etudiant'}
                            </h2>
                            <p style={{ opacity: 0.9, maxWidth: '60%', margin: '0 0 20px', lineHeight: 1.5, zIndex: 2, position: 'relative', fontSize: 15 }}>
                                {coursValides.length > 0
                                    ? `Vous avez ${coursValides.length} cours disponibles pour réviser. C'est le moment idéal pour avancer !`
                                    : `Bienvenue sur votre espace étudiant. Prêt à apprendre de nouvelles choses ?`}
                            </p>
                            <button onClick={() => navigate('/etudiant/cours')} style={{
                                background: 'white', color: 'var(--info)', border: 'none',
                                padding: '10px 24px', borderRadius: 'var(--radius-md)', fontWeight: 600,
                                cursor: 'pointer', zIndex: 2, position: 'relative', display: 'flex', alignItems: 'center', gap: 8,
                                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                            }}>
                                Voir les cours
                                <Icon name="arrow-right" size={16} />
                            </button>
                            <div style={{ position: 'absolute', right: '-10%', bottom: '-20%', width: 300, height: 300, background: 'rgba(255,255,255,0.08)', borderRadius: '50%', zIndex: 1 }} />
                            <div className="et-banner-deco" style={{ position: 'absolute', right: '5%', bottom: '15%', zIndex: 1, opacity: 0.9, background: 'rgba(255,255,255,0.15)', padding: 16, borderRadius: '24px', backdropFilter: 'blur(10px)', display: 'flex', gap: 16, transform: 'rotate(-5deg)' }}>
                                <Icon name="book-open" size={80} color="white" />
                                <Icon name="award" size={80} color="white" />
                            </div>
                        </div>

                        {/* Aperçu Académique */}
                        <div>
                            <h3 className="section-title" style={{ marginBottom: 16 }}>Aperçu Académique</h3>
                            <div className="et-stat-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
                                {[
                                    { icon: 'book',     color: '#3b82f6', title: 'Cours dispo',  count: coursValides.length, sub: 'Valides'   },
                                    { icon: 'book-open',color: '#6366f1', title: 'Matières',      count: nbMatieres,          sub: 'Programme' },
                                    { icon: 'star',     color: '#f59e0b', title: 'Évaluations',   count: 'À jour',            sub: 'Anonymes'  },
                                    ...(isDelegue ? [{ icon: 'shield', color: '#10b981', title: 'Délégué', count: 'Actif', sub: 'Rôle' }] : [])
                                ].map((stat, i) => (
                                    <div key={i} className="glass-card interactive" style={{ padding: '24px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14, borderRadius: 'var(--radius-xl)' }}>
                                        <div style={{ width: 54, height: 54, borderRadius: 18, background: stat.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 16px ${stat.color}40` }}>
                                            <Icon name={stat.icon} size={26} />
                                        </div>
                                        <div>
                                            <h4 style={{ margin: '0 0 4px', fontSize: 13, fontWeight: 700, color: 'var(--text-primary)' }}>{stat.title}</h4>
                                            <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>{stat.count} {stat.sub && `(${stat.sub})`}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar droite */}
                    <div className="et-sidebar" style={{ flex: '1 1 28%', minWidth: 300, display: 'flex', flexDirection: 'column', gap: 20 }}>
                        <div className="glass-card" style={{ padding: 24, background: 'var(--glass-bg-light)', border: '1px solid var(--glass-border)' }}>
                            <h3 className="section-title" style={{ fontSize: 15, marginBottom: 18 }}>Prochain Cours</h3>
                            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--info-soft)', color: 'var(--info)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Icon name="clock" size={24} />
                                </div>
                                <div>
                                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Mathématiques</p>
                                    <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>Demain, 08:30 • Salle 102</p>
                                </div>
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: 24, borderRadius: 'var(--radius-xl)' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                                <h3 className="section-title" style={{ fontSize: 15 }}>Calendrier</h3>
                                <span className="pill pill-neutral" style={{ fontSize: 11, textTransform: 'capitalize' }}>
                                    <Icon name="calendar" size={12} /> {new Date().toLocaleDateString('fr-FR', { month: 'long' })}
                                </span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                                {(() => {
                                    const today = new Date();
                                    const currentDay = today.getDay();
                                    const monday = new Date(today);
                                    monday.setDate(today.getDate() - (currentDay === 0 ? 6 : currentDay - 1));
                                    return [0, 1, 2, 3, 4].map((offset) => {
                                        const date = new Date(monday);
                                        date.setDate(monday.getDate() + offset);
                                        const isToday = date.toDateString() === today.toDateString();
                                        return (
                                            <div key={offset} style={{ padding: '12px 8px', borderRadius: 16, textAlign: 'center', background: isToday ? 'var(--info)' : 'transparent', color: isToday ? 'white' : 'var(--text-secondary)', boxShadow: isToday ? '0 4px 12px rgba(59,130,246,0.4)' : 'none', flex: 1, minWidth: 0 }}>
                                                <div style={{ fontSize: 10, marginBottom: 4, fontWeight: 600, opacity: isToday ? 1 : 0.7 }}>{['Lun','Mar','Mer','Jeu','Ven'][offset]}</div>
                                                <div style={{ fontSize: 15, fontWeight: 800 }}>{date.getDate()}</div>
                                            </div>
                                        );
                                    });
                                })()}
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: 20, background: 'rgba(59,130,246,0.05)', border: '1px dashed var(--info)', borderRadius: 'var(--radius-xl)' }}>
                            <h4 style={{ margin: '0 0 8px', fontSize: 13, fontWeight: 700, color: 'var(--info)' }}>Conseil du jour</h4>
                            <p style={{ margin: 0, fontSize: 11, color: 'var(--text-secondary)', lineHeight: 1.4 }}>Révisez vos chapitres dès qu'ils sont validés par l'enseignant pour une meilleure rétention.</p>
                        </div>
                    </div>
                </div>

                {/* ── Ligne 2 : Mes Cours + Derniers cours — PLEINE LARGEUR ── */}
                <div className="et-row2" style={{ display: 'flex', gap: 20, alignItems: 'stretch' }}>
                    {/* Mes Cours */}
                    <div className="et-mes-cours" style={{ flex: '1 1 55%', minWidth: 0 }}>
                        <MesCoursBanner navigate={navigate} />
                    </div>

                    {/* Derniers cours ajoutés */}
                    <div className="glass-card et-derniers" style={{ flex: '1 1 45%', minWidth: 0, padding: 24, borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                            <h3 className="section-title" style={{ margin: 0 }}>Derniers cours ajoutés</h3>
                            <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>{coursValides.length} cours</span>
                        </div>

                        {coursValides.length === 0 ? (
                            <Empty icon="book-open" title="Cahier vide" description="Les cours validés apparaîtront ici" />
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                                {coursValides.slice(0, 4).map((c, i) => (
                                    <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', borderBottom: i < Math.min(coursValides.length, 4) - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                                        <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <Icon name="file-text" size={17} />
                                        </div>
                                        <div style={{ flex: 1, minWidth: 0 }}>
                                            <h4 style={{ margin: '0 0 3px', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                {c.titre_chapitre || 'Chapitre sans titre'}
                                            </h4>
                                            <p style={{ margin: 0, fontSize: 11, color: 'var(--text-muted)' }}>
                                                {c.matiere?.nom || '—'} • {new Date(c.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </Layout>
    );
}

// ─── Bannière Mes Cours ────────────────────────────────────────────────────────
function MesCoursBanner({ navigate }) {
    const [hoverEcrire, setHoverEcrire]   = useState(false);
    const [hoverCreer,  setHoverCreer]    = useState(false);

    return (
        <div style={{
            borderRadius: 'var(--radius-xl)',
            overflow: 'hidden',
            border: '1px solid #e0e7ff',
            background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 60%, #4f46e5 100%)',
            padding: '32px 32px 0',
            position: 'relative',
        }}>
            {/* Décorations fond */}
            <div style={{ position:'absolute', top:-40, right:-40, width:200, height:200, borderRadius:'50%', background:'rgba(255,255,255,0.04)', pointerEvents:'none' }} />
            <div style={{ position:'absolute', bottom:0, right:60, width:120, height:120, borderRadius:'50%', background:'rgba(255,255,255,0.03)', pointerEvents:'none' }} />

            {/* En-tête */}
            <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:20 }}>
                <div>
                    <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:8 }}>
                        <div style={{ width:36, height:36, borderRadius:10, background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                            <Icon name="book-open" size={18} style={{ color:'#fff' }} />
                        </div>
                        <h3 style={{ margin:0, fontSize:20, fontWeight:800, color:'#fff' }}>Mes Cours</h3>
                    </div>
                    <p style={{ margin:0, fontSize:13, color:'rgba(255,255,255,0.65)', maxWidth:380, lineHeight:1.5 }}>
                        Votre carnet personnel — créez des cours, rédigez vos notes et suivez votre progression à votre rythme.
                    </p>
                </div>
            </div>

            {/* Deux boutons d'action principaux */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:28 }}>
                {/* Écrire dans mes cours */}
                <button
                    onClick={() => navigate('/etudiant/notes')}
                    onMouseEnter={() => setHoverEcrire(true)}
                    onMouseLeave={() => setHoverEcrire(false)}
                    style={{
                        display:'flex', alignItems:'center', gap:14,
                        background: hoverEcrire ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.92)',
                        border:'none', borderRadius:16, padding:'18px 20px',
                        cursor:'pointer',
                        transition:'all .2s',
                        transform: hoverEcrire ? 'translateY(-2px)' : 'translateY(0)',
                        boxShadow: hoverEcrire ? '0 8px 24px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.1)',
                    }}
                >
                    <div style={{ width:44, height:44, borderRadius:12, background:'#ede9fe', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <Icon name="edit" size={20} style={{ color:'#6d28d9' }} />
                    </div>
                    <div style={{ textAlign:'left' }}>
                        <p style={{ margin:0, fontSize:14, fontWeight:800, color:'#1e1b4b' }}>Écrire dans mes cours</p>
                        <p style={{ margin:'2px 0 0', fontSize:12, color:'#64748b' }}>Ouvrir et rédiger mes notes</p>
                    </div>
                    <Icon name="arrow-right" size={16} style={{ color:'#6d28d9', marginLeft:'auto' }} />
                </button>

                {/* Créer un nouveau cours */}
                <button
                    onClick={() => navigate('/etudiant/notes?new=1')}
                    onMouseEnter={() => setHoverCreer(true)}
                    onMouseLeave={() => setHoverCreer(false)}
                    style={{
                        display:'flex', alignItems:'center', gap:14,
                        background: hoverCreer ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.1)',
                        border:'1.5px solid rgba(255,255,255,0.25)', borderRadius:16, padding:'18px 20px',
                        cursor:'pointer',
                        transition:'all .2s',
                        transform: hoverCreer ? 'translateY(-2px)' : 'translateY(0)',
                        boxShadow: hoverCreer ? '0 8px 24px rgba(0,0,0,0.15)' : 'none',
                    }}
                >
                    <div style={{ width:44, height:44, borderRadius:12, background:'rgba(255,255,255,0.15)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <Icon name="plus-circle" size={20} style={{ color:'#fff' }} />
                    </div>
                    <div style={{ textAlign:'left' }}>
                        <p style={{ margin:0, fontSize:14, fontWeight:800, color:'#fff' }}>Créer un nouveau cours</p>
                        <p style={{ margin:'2px 0 0', fontSize:12, color:'rgba(255,255,255,0.6)' }}>Ajouter une nouvelle fiche</p>
                    </div>
                    <Icon name="arrow-right" size={16} style={{ color:'rgba(255,255,255,0.6)', marginLeft:'auto' }} />
                </button>
            </div>

            {/* Bande décorative bas */}
            <div style={{ marginLeft:-32, marginRight:-32, height:6, background:'linear-gradient(90deg, #818cf8 0%, #6d28d9 50%, #4f46e5 100%)', opacity:0.6 }} />
        </div>
    );
}

export default StudentDashboard;
