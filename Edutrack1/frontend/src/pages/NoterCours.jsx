import { useState, useEffect } from 'react';
import api from '../services/api';
import Layout from '../components/Layout';
import Icon from '../components/Icon';
import { LoadingScreen, useAuth, MessageBox, Empty } from '../components/Common';
import { studentMenu } from '../utils/menus';

/* Composant : note par etoiles */
function StarRating({ value, onChange, label }) {
    return (
        <div>
            <label style={{
                display: 'block',
                fontSize: 12.5,
                fontWeight: 600,
                color: 'var(--text-secondary)',
                marginBottom: 8,
                textTransform: 'uppercase',
                letterSpacing: 0.6,
            }}>
                {label}
            </label>
            <div style={{ display: 'flex', gap: 8 }}>
                {[1, 2, 3, 4, 5].map(star => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => onChange(star)}
                        style={{
                            background: 'none',
                            border: 'none',
                            padding: 4,
                            cursor: 'pointer',
                            transition: 'transform 0.15s',
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        aria-label={`${star} etoile${star > 1 ? 's' : ''}`}
                    >
                        <Icon
                            name="star"
                            size={32}
                            color={star <= value ? 'var(--accent)' : 'rgba(255, 255, 255, 0.15)'}
                            strokeWidth={1.5}
                            style={{
                                fill: star <= value ? 'var(--accent)' : 'transparent',
                                filter: star <= value ? 'drop-shadow(0 0 6px rgba(244, 184, 96, 0.4))' : 'none',
                            }}
                        />
                    </button>
                ))}
                <span style={{
                    marginLeft: 12,
                    alignSelf: 'center',
                    fontSize: 14,
                    fontWeight: 700,
                    color: 'var(--accent)',
                    fontFamily: 'var(--font-display)',
                }}>
                    {value}/5
                </span>
            </div>
        </div>
    );
}

function NoterCours() {
    const { user, ready } = useAuth(['etudiant', 'delegue'], '/etudiant/login');
    const [cours, setCours] = useState([]);
    const [selectedCours, setSelectedCours] = useState(null);
    const [note, setNote] = useState({
        note_clarte: 3, note_contenu: 3, note_supports: 3, commentaire: '',
    });
    const [message, setMessage] = useState({ text: '', type: '' });
    const [loading, setLoading] = useState(false);
    const [fetchLoading, setFetchLoading] = useState(true);

    useEffect(() => {
        if (!ready) return;
        const fetchCours = async () => {
            try {
                const res = await api.get('/etudiant/cours');
                setCours(res.data);
            } catch (e) { console.error(e); }
            finally { setFetchLoading(false); }
        };
        fetchCours();
    }, [ready]);

    const handleSubmit = async () => {
        if (!selectedCours) return;
        setLoading(true);
        setMessage({ text: '', type: '' });
        try {
            await api.post('/cours/noter', {
                cours_id: selectedCours.id,
                ...note,
            });
            setMessage({ text: 'Evaluation enregistree. Merci pour votre retour !', type: 'success' });
            setSelectedCours(null);
            setNote({ note_clarte: 3, note_contenu: 3, note_supports: 3, commentaire: '' });
            setTimeout(() => setMessage({ text: '', type: '' }), 4000);
        } catch (error) {
            setMessage({
                text: error.response?.data?.erreur || 'Erreur lors de l\'evaluation',
                type: 'error',
            });
        } finally {
            setLoading(false);
        }
    };

    if (!ready || fetchLoading) return <LoadingScreen />;

    const isDelegue = user?.role === 'delegue';
    const coursAEvaluer = cours.filter(c => c.statut === 'valide');

    return (
        <Layout
            user={user}
            role={user?.role}
            menuItems={studentMenu(isDelegue)}
            title="Evaluer les cours"
            subtitle="Donnez votre avis de maniere anonyme"
        >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
                {/* Left Column (Evaluation Area) */}
                <div style={{ flex: '1 1 65%', display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
                    {selectedCours ? (
                        <div className="glass-card" style={{ padding: 32 }}>
                            <div style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                justifyContent: 'space-between',
                                gap: 16,
                                marginBottom: 24,
                                paddingBottom: 18,
                                borderBottom: '1px solid var(--glass-border)',
                            }}>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{
                                        fontSize: 20,
                                        fontWeight: 700,
                                        color: 'var(--text-primary)',
                                        margin: '0 0 4px',
                                        fontFamily: 'var(--font-display)',
                                    }}>
                                        {selectedCours.matiere?.nom}
                                    </h3>
                                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
                                        {selectedCours.titre_chapitre}
                                        <span style={{ opacity: 0.5, margin: '0 8px' }}>·</span>
                                        {new Date(selectedCours.date).toLocaleDateString('fr-FR')}
                                    </p>
                                </div>
                                <button onClick={() => setSelectedCours(null)} className="btn btn-ghost btn-sm">
                                    <Icon name="x" size={14} />
                                </button>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
                                <StarRating
                                    value={note.note_clarte}
                                    onChange={(v) => setNote({ ...note, note_clarte: v })}
                                    label="Clarté du cours"
                                />
                                <StarRating
                                    value={note.note_contenu}
                                    onChange={(v) => setNote({ ...note, note_contenu: v })}
                                    label="Respect du programme"
                                />
                                <StarRating
                                    value={note.note_supports}
                                    onChange={(v) => setNote({ ...note, note_supports: v })}
                                    label="Supports utilisés"
                                />

                                <div className="field">
                                    <label className="label">Commentaire (optionnel)</label>
                                    <textarea
                                        value={note.commentaire}
                                        onChange={(e) => setNote({ ...note, commentaire: e.target.value })}
                                        className="textarea"
                                        rows="4"
                                        placeholder="Partagez votre avis sur ce cours..."
                                    />
                                    <p className="hint" style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                                        <Icon name="lock" size={12} />
                                        Votre évaluation est totalement anonyme
                                    </p>
                                </div>

                                <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                                    <button onClick={() => setSelectedCours(null)} className="btn btn-secondary">
                                        Annuler
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        className="btn btn-primary"
                                        style={{ flex: 1 }}
                                    >
                                        {loading ? (
                                            <><div className="spinner spinner-sm" /> Envoi...</>
                                        ) : (
                                            <><Icon name="send" size={15} /> Envoyer mon évaluation</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="glass-card" style={{ padding: 48, textAlign: 'center', border: '2px dashed var(--glass-border)', background: 'transparent' }}>
                            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--glass-bg-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                                <Icon name="star" size={40} color="var(--text-muted)" />
                            </div>
                            <h3 style={{ margin: '0 0 8px', fontSize: 20, color: 'var(--text-primary)' }}>Prêt à évaluer ?</h3>
                            <p style={{ margin: 0, color: 'var(--text-muted)', maxWidth: 300, margin: '0 auto' }}>
                                Sélectionnez un cours dans la liste à droite pour commencer votre évaluation anonyme.
                            </p>
                        </div>
                    )}
                </div>

                {/* Right Column (Sidebar - Course List) */}
                <div style={{ flex: '1 1 30%', minWidth: 320, display: 'flex', flexDirection: 'column', gap: 24 }}>
                    <div className="glass-card" style={{ padding: 24 }}>
                        <h3 className="section-title" style={{ fontSize: 15, marginBottom: 18 }}>Cours à évaluer</h3>
                        
                        {coursAEvaluer.length === 0 ? (
                            <p style={{ fontSize: 13, color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>
                                Aucun cours récent à évaluer.
                            </p>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                {coursAEvaluer.map(c => (
                                    <button
                                        key={c.id}
                                        onClick={() => setSelectedCours(c)}
                                        className={`glass-card interactive ${selectedCours?.id === c.id ? 'active' : ''}`}
                                        style={{
                                            padding: 16,
                                            textAlign: 'left',
                                            width: '100%',
                                            border: selectedCours?.id === c.id ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                            background: selectedCours?.id === c.id ? 'var(--primary-soft)' : 'var(--glass-bg-light)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: 8
                                        }}
                                    >
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase' }}>
                                                {c.matiere?.nom}
                                            </span>
                                            <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                                                {new Date(c.date).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' })}
                                            </span>
                                        </div>
                                        <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {c.titre_chapitre}
                                        </p>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="glass-card" style={{ padding: 20, background: 'var(--accent-soft)', border: '1px solid var(--accent)', borderRadius: 'var(--radius-xl)' }}>
                         <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 10 }}>
                             <Icon name="shield-check" size={20} color="var(--accent)" />
                             <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: 'var(--accent)' }}>Confidentialité</h4>
                         </div>
                         <p style={{ margin: 0, fontSize: 11, color: 'var(--text-primary)', opacity: 0.8, lineHeight: 1.5 }}>
                             Vos retours sont précieux pour améliorer la qualité de l'enseignement. L'anonymat est garanti par le système.
                         </p>
                    </div>
                </div>
            </div>
        </Layout>
    );
}

export default NoterCours;
