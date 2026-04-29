import Logo from './Logo';
import Icon from './Icon';

/* ─────────────────────────────────────────────────────────────────────────────
   AuthLayout — Split-screen pour toutes les pages de connexion.

   Structure panneau gauche (de haut en bas) :
     1. En-tête  : logo EduTrack
     2. Titre    : "Espace Administrateur / Enseignant / Étudiant"  — centré
     3. Illustration SVG contextuelle                               — centrée
     4. Description                                                 — centrée
     5. Badges fonctionnalités                                      — centrés
───────────────────────────────────────────────────────────────────────────── */

const FONT = "'Lexend', 'Segoe UI', system-ui, sans-serif";

export default function AuthLayout({ gradientFrom, gradientTo, illustration, role, children }) {
    return (
        <div className="auth-split" style={{ display:'flex', minHeight:'100vh', fontFamily:FONT }}>

            {/* ══ PANNEAU GAUCHE ══ */}
            <div className="auth-panel-left" style={{
                flex: '0 0 48%',
                background: `linear-gradient(150deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '36px 32px 40px',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* Cercles décoratifs */}
                <div style={{ position:'absolute', top:-130, left:-130, width:400, height:400, borderRadius:'50%', background:'rgba(255,255,255,0.05)', pointerEvents:'none' }} />
                <div style={{ position:'absolute', bottom:-90, right:-90, width:300, height:300, borderRadius:'50%', background:'rgba(255,255,255,0.06)', pointerEvents:'none' }} />
                <div style={{ position:'absolute', top:'40%', right:-60, width:200, height:200, borderRadius:'50%', background:'rgba(0,0,0,0.07)', pointerEvents:'none' }} />

                {/* ── 1. EN-TÊTE : logo EduTrack ── */}
                <div style={{ alignSelf:'flex-start', display:'flex', alignItems:'center', gap:10, marginBottom:28, zIndex:1 }}>
                    <div style={{ width:40, height:40, borderRadius:12, background:'rgba(255,255,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                        <Logo size={24} color="#ffffff" />
                    </div>
                    <span style={{ fontFamily: FONT, fontWeight:800, fontSize:20, color:'#fff', letterSpacing:'-0.4px' }}>
                        EduTrack
                    </span>
                </div>

                {/* ── 2. TITRE du rôle — centré ── */}
                <div style={{ textAlign:'center', zIndex:1, marginBottom:16 }}>
                    <h2 style={{
                        margin: 0,
                        fontFamily: FONT,
                        fontWeight: 800,
                        fontSize: 26,
                        color: '#fff',
                        letterSpacing: '-0.5px',
                        lineHeight: 1.2,
                    }}>
                        {role.titre}
                    </h2>
                </div>

                {/* ── 3. ILLUSTRATION — centrée ── */}
                <div className="auth-illus" style={{ zIndex:1, width:'100%', display:'flex', alignItems:'center', justifyContent:'center', flex:1, minHeight:0 }}>
                    {illustration}
                </div>

                {/* ── 4. DESCRIPTION — centrée ── */}
                <div className="auth-bottom" style={{ textAlign:'center', zIndex:1, marginBottom:20, maxWidth:320 }}>
                    <p style={{
                        margin: 0,
                        fontFamily: FONT,
                        fontSize: 13.5,
                        fontWeight: 400,
                        color: 'rgba(255,255,255,0.75)',
                        lineHeight: 1.65,
                    }}>
                        {role.description}
                    </p>
                </div>

                {/* ── 5. BADGES fonctionnalités — centrés ── */}
                <div className="auth-bottom" style={{ display:'flex', flexWrap:'wrap', gap:8, justifyContent:'center', zIndex:1 }}>
                    {role.features.map((f, i) => (
                        <span key={i} style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            background: 'rgba(255,255,255,0.14)',
                            backdropFilter: 'blur(6px)',
                            padding: '5px 13px',
                            borderRadius: 999,
                            fontSize: 12,
                            fontWeight: 600,
                            fontFamily: FONT,
                            color: '#fff',
                            border: '1px solid rgba(255,255,255,0.18)',
                        }}>
                            <Icon name={f.icon} size={12} />
                            {f.label}
                        </span>
                    ))}
                </div>
            </div>

            {/* ══ PANNEAU DROIT : Formulaire ══ */}
            <div className="auth-panel-right" style={{
                flex: 1,
                background: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '48px',
                overflowY: 'auto',
                fontFamily: FONT,
            }}>
                <div className="auth-form-inner" style={{ width:'100%', maxWidth:400 }}>
                    {children}
                    <div style={{ marginTop:28, textAlign:'center' }}>
                        <a href="/" style={{ fontFamily:FONT, fontSize:13, color:'#94a3b8', display:'inline-flex', alignItems:'center', gap:6, textDecoration:'none' }}>
                            <Icon name="arrow-left" size={14} />
                            Retour à l'accueil
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Illustration Étudiant — homme noir qui étudie à son bureau
───────────────────────────────────────────────────────────────────────────── */
export function IllustrationEtudiant() {
    return (
        <svg viewBox="0 0 420 380" width="100%" style={{ maxHeight:340 }} xmlns="http://www.w3.org/2000/svg">
            {/* Étagère livres */}
            <rect x="20" y="30" width="380" height="160" rx="6" fill="rgba(255,255,255,0.07)" />
            {[{x:30,w:18,h:75,c:'#f472b6'},{x:50,w:14,h:60,c:'#fb923c'},{x:66,w:20,h:82,c:'#34d399'},{x:88,w:16,h:68,c:'#60a5fa'},
              {x:106,w:12,h:55,c:'#a78bfa'},{x:120,w:18,h:76,c:'#fbbf24'},{x:160,w:14,h:65,c:'#f87171'},{x:176,w:20,h:80,c:'#34d399'},
              {x:198,w:16,h:63,c:'#818cf8'},{x:216,w:18,h:72,c:'#fb923c'},{x:270,w:20,h:78,c:'#f472b6'},{x:292,w:14,h:61,c:'#60a5fa'},
              {x:308,w:18,h:74,c:'#a3e635'},{x:328,w:16,h:67,c:'#fbbf24'},{x:346,w:12,h:53,c:'#f87171'},{x:360,w:22,h:85,c:'#818cf8'},
            ].map((b,i) => <rect key={i} x={b.x} y={188-b.h} width={b.w} height={b.h} rx="2" fill={b.c} opacity="0.75" />)}
            <rect x="20" y="188" width="380" height="5" rx="2" fill="rgba(255,255,255,0.18)" />

            {/* Bureau */}
            <rect x="60" y="268" width="300" height="12" rx="5" fill="rgba(255,255,255,0.22)" />
            <rect x="80" y="280" width="10" height="70" rx="3" fill="rgba(255,255,255,0.12)" />
            <rect x="330" y="280" width="10" height="70" rx="3" fill="rgba(255,255,255,0.12)" />

            {/* Laptop */}
            <rect x="155" y="230" width="130" height="78" rx="6" fill="#1e293b" />
            <rect x="160" y="234" width="120" height="70" rx="4" fill="#0f172a" />
            <rect x="165" y="238" width="110" height="18" rx="3" fill="#1d4ed8" opacity="0.85" />
            <rect x="165" y="260" width="70" height="5" rx="2" fill="#475569" />
            <rect x="165" y="269" width="90" height="5" rx="2" fill="#334155" />
            <rect x="165" y="278" width="55" height="5" rx="2" fill="#334155" />
            <rect x="140" y="307" width="160" height="7" rx="3" fill="#334155" />
            <rect x="195" y="313" width="50" height="3" rx="1.5" fill="#1e293b" />

            {/* Livres empilés */}
            <rect x="70" y="238" width="72" height="12" rx="3" fill="#f472b6" opacity="0.9" />
            <rect x="70" y="226" width="66" height="12" rx="3" fill="#60a5fa" opacity="0.9" />
            <rect x="70" y="214" width="70" height="12" rx="3" fill="#fbbf24" opacity="0.9" />
            <rect x="70" y="214" width="5" height="38" rx="1" fill="rgba(0,0,0,0.18)" />

            {/* Lampe */}
            <rect x="310" y="198" width="5" height="72" rx="2.5" fill="rgba(255,255,255,0.35)" />
            <path d="M315 198 Q330 188 344 195" stroke="rgba(255,255,255,0.35)" strokeWidth="4" strokeLinecap="round" fill="none" />
            <ellipse cx="344" cy="195" rx="20" ry="11" fill="#fef3c7" opacity="0.55" />

            {/* Tasse */}
            <rect x="314" y="250" width="26" height="20" rx="4" fill="rgba(255,255,255,0.28)" />
            <path d="M340 257 Q349 257 349 263 Q349 270 340 270" stroke="rgba(255,255,255,0.28)" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Casque audio */}
            <path d="M178 138 Q178 118 210 115 Q242 118 242 138" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" fill="none" />
            <rect x="171" y="134" width="14" height="20" rx="5" fill="#1e293b" />
            <rect x="235" y="134" width="14" height="20" rx="5" fill="#1e293b" />
            <rect x="173" y="136" width="10" height="16" rx="4" fill="#6d28d9" />
            <rect x="237" y="136" width="10" height="16" rx="4" fill="#6d28d9" />

            {/* Cou + tête */}
            <rect x="202" y="204" width="18" height="26" rx="5" fill="#2d1508" />
            <circle cx="211" cy="172" r="40" fill="#2d1508" />
            <ellipse cx="211" cy="140" rx="37" ry="13" fill="#140904" />
            <ellipse cx="181" cy="152" rx="11" ry="16" fill="#140904" />
            <ellipse cx="241" cy="152" rx="11" ry="16" fill="#140904" />
            <ellipse cx="199" cy="170" rx="7.5" ry="8.5" fill="#0a0503" />
            <ellipse cx="223" cy="170" rx="7.5" ry="8.5" fill="#0a0503" />
            <circle cx="200.5" cy="168.5" r="2.5" fill="#fff" />
            <circle cx="224.5" cy="168.5" r="2.5" fill="#fff" />
            <path d="M201 188 Q211 195 221 188" stroke="#140904" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Corps + bras */}
            <path d="M174 296 Q166 316 162 355 L260 355 Q256 316 246 296 Q234 284 211 282 Q188 284 174 296Z" fill="#166534" />
            <path d="M198 286 L211 302 L224 286 L218 281 L211 291 L204 281Z" fill="#f8fafc" />
            <path d="M174 300 Q157 310 152 332 L164 336 Q166 316 178 306Z" fill="#2d1508" />
            <path d="M248 300 Q265 310 270 332 L258 336 Q256 316 242 306Z" fill="#2d1508" />

            {/* Cartes flottantes */}
            <g transform="translate(18,105)">
                <rect width="68" height="46" rx="9" fill="rgba(255,255,255,0.17)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                <text x="9" y="17" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontWeight="600" fontFamily="Lexend,sans-serif">Note</text>
                <text x="9" y="37" fill="#fff" fontSize="21" fontWeight="800" fontFamily="Lexend,sans-serif">A+</text>
            </g>
            <g transform="translate(324,100)">
                <rect width="80" height="46" rx="9" fill="rgba(255,255,255,0.17)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                <text x="9" y="17" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontWeight="600" fontFamily="Lexend,sans-serif">Validés</text>
                <text x="9" y="37" fill="#4ade80" fontSize="21" fontWeight="800" fontFamily="Lexend,sans-serif">12</text>
            </g>
        </svg>
    );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Illustration Enseignant — homme noir devant un tableau de classe
───────────────────────────────────────────────────────────────────────────── */
export function IllustrationEnseignant() {
    return (
        <svg viewBox="0 0 420 380" width="100%" style={{ maxHeight:340 }} xmlns="http://www.w3.org/2000/svg">
            {/* Tableau */}
            <rect x="20" y="20" width="290" height="165" rx="8" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
            <rect x="20" y="174" width="290" height="7" rx="3" fill="rgba(255,255,255,0.18)" />
            <rect x="252" y="175" width="26" height="4" rx="2" fill="rgba(255,255,255,0.65)" />
            {/* Contenu tableau */}
            <text x="36" y="46" fill="rgba(255,255,255,0.88)" fontSize="10" fontWeight="700" fontFamily="Lexend,monospace">Suivi Académique — EduTrack</text>
            <line x1="36" y1="52" x2="296" y2="52" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            {[{x:44,h:48,c:'#60a5fa'},{x:66,h:62,c:'#34d399'},{x:88,h:38,c:'#f472b6'},{x:110,h:70,c:'#fbbf24'},{x:132,h:52,c:'#a78bfa'},{x:154,h:44,c:'#60a5fa'}].map((b,i)=>(
                <rect key={i} x={b.x} y={150-b.h} width="16" height={b.h} rx="3" fill={b.c} opacity="0.85" />
            ))}
            <line x1="36" y1="150" x2="185" y2="150" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
            <rect x="200" y="65" width="96" height="78" rx="6" fill="rgba(255,255,255,0.08)" />
            {[{c:'#60a5fa',l:'Présences'},{c:'#34d399',l:'Validés'},{c:'#f472b6',l:'Absences'},{c:'#fbbf24',l:'Évaluations'}].map((r,i)=>(
                <g key={i}><circle cx="210" cy={79+i*16} r="4" fill={r.c} /><text x="218" y={83+i*16} fill="rgba(255,255,255,0.75)" fontSize="9" fontFamily="Lexend,sans-serif">{r.l}</text></g>
            ))}

            {/* Sol */}
            <rect x="0" y="340" width="420" height="40" fill="rgba(0,0,0,0.12)" />
            <rect x="0" y="340" width="420" height="5" fill="rgba(255,255,255,0.09)" />

            {/* Bureaux étudiants fond */}
            {[55,165,275].map((x,i)=>(
                <g key={i}>
                    <rect x={x} y="288" width="68" height="9" rx="3" fill="rgba(255,255,255,0.1)" />
                    <ellipse cx={x+34} cy="278" rx="15" ry="15" fill="rgba(255,255,255,0.09)" />
                </g>
            ))}

            {/* Enseignant */}
            <path d="M297 268 Q289 290 285 345 L375 345 Q371 290 363 268 Q349 255 330 253 Q311 255 297 268Z" fill="#1e3a8a" />
            <path d="M317 257 L330 273 L343 257 L336 252 L330 262 L324 252Z" fill="#f8fafc" />
            <path d="M326 257 L330 273 L334 257 L331 252 L329 252Z" fill="#fbbf24" />
            <rect x="349" y="268" width="12" height="14" rx="3" fill="rgba(255,255,255,0.15)" />
            <rect x="352" y="266" width="6" height="4" rx="1" fill="rgba(255,255,255,0.45)" />
            <rect x="297" y="345" width="22" height="28" rx="4" fill="#172554" />
            <rect x="339" y="345" width="22" height="28" rx="4" fill="#172554" />
            <ellipse cx="308" cy="373" rx="16" ry="7" fill="#0f172a" />
            <ellipse cx="350" cy="373" rx="16" ry="7" fill="#0f172a" />
            <rect x="322" y="222" width="16" height="26" rx="5" fill="#2d1508" />
            <circle cx="330" cy="196" r="38" fill="#2d1508" />
            <ellipse cx="330" cy="166" rx="34" ry="12" fill="#140904" />
            <ellipse cx="302" cy="177" rx="10" ry="15" fill="#140904" />
            <ellipse cx="358" cy="177" rx="10" ry="15" fill="#140904" />
            {/* Lunettes */}
            <circle cx="319" cy="194" r="10" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
            <circle cx="341" cy="194" r="10" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
            <line x1="329" y1="194" x2="331" y2="194" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
            <line x1="309" y1="192" x2="303" y2="189" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
            <line x1="351" y1="192" x2="357" y2="189" stroke="rgba(255,255,255,0.6)" strokeWidth="2" />
            <ellipse cx="319" cy="194" rx="5.5" ry="6.5" fill="#0a0503" />
            <ellipse cx="341" cy="194" rx="5.5" ry="6.5" fill="#0a0503" />
            <circle cx="320.5" cy="192.5" r="1.8" fill="#fff" />
            <circle cx="342.5" cy="192.5" r="1.8" fill="#fff" />
            <path d="M321 210 Q330 217 339 210" stroke="#140904" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Bras pointant tableau */}
            <path d="M297 272 Q273 266 246 242 Q239 234 243 227 Q247 221 256 226 Q279 248 295 260Z" fill="#2d1508" />
            <ellipse cx="244" cy="226" rx="8" ry="6" fill="#2d1508" />
            <rect x="225" y="221" width="22" height="6" rx="3" fill="#fff" opacity="0.88" />
            {/* Bras droit + carnet */}
            <path d="M363 272 Q379 282 383 304 L370 308 Q367 290 355 280Z" fill="#2d1508" />
            <ellipse cx="382" cy="308" rx="8" ry="6" fill="#2d1508" />
            <rect x="372" y="292" width="34" height="44" rx="4" fill="#fef3c7" stroke="#fbbf24" strokeWidth="1.5" />
            <rect x="372" y="292" width="5" height="44" rx="3" fill="#fbbf24" />
            <line x1="381" y1="304" x2="400" y2="304" stroke="#fbbf24" strokeWidth="1.5" />
            <line x1="381" y1="314" x2="400" y2="314" stroke="#fbbf24" strokeWidth="1.5" />
            <line x1="381" y1="324" x2="394" y2="324" stroke="#fbbf24" strokeWidth="1.5" />

            {/* Cartes stat */}
            <g transform="translate(15,200)">
                <rect width="88" height="52" rx="9" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.24)" strokeWidth="1" />
                <text x="9" y="18" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="Lexend,sans-serif">Étudiants</text>
                <text x="9" y="40" fill="#fff" fontSize="22" fontWeight="800" fontFamily="Lexend,sans-serif">48</text>
            </g>
            <g transform="translate(15,264)">
                <rect width="88" height="52" rx="9" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.24)" strokeWidth="1" />
                <text x="9" y="18" fill="rgba(255,255,255,0.6)" fontSize="8.5" fontFamily="Lexend,sans-serif">Présents</text>
                <text x="9" y="40" fill="#4ade80" fontSize="22" fontWeight="800" fontFamily="Lexend,sans-serif">42</text>
            </g>
        </svg>
    );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Illustration Admin — homme noir professionnel devant des écrans
───────────────────────────────────────────────────────────────────────────── */
export function IllustrationAdmin() {
    return (
        <svg viewBox="0 0 420 380" width="100%" style={{ maxHeight:340 }} xmlns="http://www.w3.org/2000/svg">
            {/* Bureau */}
            <rect x="40" y="278" width="340" height="14" rx="5" fill="rgba(255,255,255,0.2)" />
            <rect x="65" y="292" width="12" height="65" rx="4" fill="rgba(255,255,255,0.12)" />
            <rect x="343" y="292" width="12" height="65" rx="4" fill="rgba(255,255,255,0.12)" />

            {/* Écran principal */}
            <rect x="90" y="110" width="240" height="168" rx="10" fill="#0f172a" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
            <rect x="96" y="116" width="228" height="156" rx="7" fill="#1e293b" />
            <rect x="96" y="116" width="228" height="26" rx="7" fill="#0f172a" />
            <circle cx="108" cy="129" r="4.5" fill="#ef4444" />
            <circle cx="122" cy="129" r="4.5" fill="#f59e0b" />
            <circle cx="136" cy="129" r="4.5" fill="#22c55e" />
            <text x="196" y="133" fill="rgba(255,255,255,0.45)" fontSize="8.5" textAnchor="middle" fontFamily="Lexend,sans-serif">Dashboard — EduTrack Admin</text>
            {[{x:102,l:'Étudiants',v:'247',c:'#818cf8'},{x:174,l:'Enseignants',v:'18',c:'#34d399'},{x:246,l:'Classes',v:'12',c:'#f472b6'}].map((s,i)=>(
                <g key={i}>
                    <rect x={s.x} y="148" width="64" height="34" rx="5" fill="rgba(255,255,255,0.06)" />
                    <text x={s.x+7} y="162" fill="rgba(255,255,255,0.42)" fontSize="7.5" fontFamily="Lexend,sans-serif">{s.l}</text>
                    <text x={s.x+7} y="175" fill={s.c} fontSize="12" fontWeight="800" fontFamily="Lexend,sans-serif">{s.v}</text>
                </g>
            ))}
            <polyline points="102,258 128,240 154,250 180,228 206,235 232,218 258,225 284,210 308,216" stroke="#818cf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9" />
            <line x1="96" y1="268" x2="320" y2="268" stroke="rgba(255,255,255,0.09)" strokeWidth="1" />
            <rect x="193" y="276" width="34" height="4" rx="2" fill="rgba(255,255,255,0.18)" />
            <rect x="178" y="280" width="64" height="3" rx="1.5" fill="rgba(255,255,255,0.12)" />

            {/* Écran gauche */}
            <rect x="8" y="148" width="90" height="114" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
            <rect x="12" y="152" width="82" height="106" rx="5" fill="#1e293b" />
            <rect x="12" y="152" width="82" height="17" rx="5" fill="#0f172a" />
            {[{x:18,h:26,c:'#f472b6'},{x:33,h:42,c:'#60a5fa'},{x:48,h:33,c:'#34d399'},{x:63,h:52,c:'#a78bfa'},{x:78,h:38,c:'#f59e0b'}].map((b,i)=>(
                <rect key={i} x={b.x} y={252-b.h} width="9" height={b.h} rx="2" fill={b.c} opacity="0.85" />
            ))}
            <line x1="14" y1="252" x2="92" y2="252" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />

            {/* Écran droit */}
            <rect x="322" y="148" width="90" height="114" rx="8" fill="#0f172a" stroke="rgba(255,255,255,0.1)" strokeWidth="1.5" />
            <rect x="326" y="152" width="82" height="106" rx="5" fill="#1e293b" />
            <rect x="326" y="152" width="82" height="17" rx="5" fill="#0f172a" />
            <circle cx="367" cy="216" r="27" fill="transparent" stroke="#818cf8" strokeWidth="15" strokeDasharray="50 101" />
            <circle cx="367" cy="216" r="27" fill="transparent" stroke="#34d399" strokeWidth="15" strokeDasharray="34 117" strokeDashoffset="-50" />
            <circle cx="367" cy="216" r="27" fill="transparent" stroke="#f472b6" strokeWidth="15" strokeDasharray="17 134" strokeDashoffset="-84" />
            <circle cx="367" cy="216" r="15" fill="#1e293b" />
            <text x="367" y="220" fill="#fff" fontSize="8.5" fontWeight="700" textAnchor="middle" fontFamily="Lexend,sans-serif">76%</text>

            {/* Clavier */}
            <rect x="156" y="282" width="108" height="11" rx="4" fill="rgba(255,255,255,0.16)" />
            {[...Array(9)].map((_,i)=><rect key={i} x={161+i*10} y={284} width="8" height="6" rx="1.5" fill="rgba(255,255,255,0.1)" />)}
            <rect x="278" y="278" width="20" height="28" rx="10" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
            <line x1="288" y1="278" x2="288" y2="292" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />

            {/* Admin */}
            <path d="M180 298 Q172 320 168 368 L252 368 Q248 320 240 298 Q228 285 210 283 Q192 285 180 298Z" fill="#312e81" />
            <path d="M197 286 L210 302 L223 286 L217 282 L210 292 L203 282Z" fill="#f8fafc" />
            <rect x="200" y="222" width="18" height="26" rx="5" fill="#2d1508" />
            <circle cx="209" cy="196" r="38" fill="#2d1508" />
            <ellipse cx="209" cy="166" rx="34" ry="12" fill="#140904" />
            <ellipse cx="181" cy="177" rx="10" ry="15" fill="#140904" />
            <ellipse cx="237" cy="177" rx="10" ry="15" fill="#140904" />
            <ellipse cx="197" cy="194" rx="7" ry="8" fill="#0a0503" />
            <ellipse cx="221" cy="194" rx="7" ry="8" fill="#0a0503" />
            <circle cx="198.5" cy="192.5" r="2" fill="#fff" />
            <circle cx="222.5" cy="192.5" r="2" fill="#fff" />
            <path d="M191 175 Q198 172 205 175" stroke="#140904" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M213 175 Q220 172 227 175" stroke="#140904" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M199 211 Q209 217 219 211" stroke="#140904" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M180 302 Q164 312 158 334 L171 338 Q173 318 184 308Z" fill="#2d1508" />
            <ellipse cx="159" cy="338" rx="9" ry="6" fill="#2d1508" />
            <path d="M240 302 Q256 312 262 334 L249 338 Q247 318 236 308Z" fill="#2d1508" />
            <ellipse cx="261" cy="338" rx="9" ry="6" fill="#2d1508" />

            {/* Notifications */}
            <g transform="translate(322,60)">
                <rect width="80" height="48" rx="9" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                <circle cx="13" cy="13" r="5.5" fill="#22c55e" />
                <text x="22" y="17" fill="#fff" fontSize="8.5" fontWeight="600" fontFamily="Lexend,sans-serif">Validé</text>
                <text x="9" y="36" fill="rgba(255,255,255,0.65)" fontSize="8" fontFamily="Lexend,sans-serif">Étudiant #247</text>
            </g>
            <g transform="translate(10,60)">
                <rect width="80" height="48" rx="9" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                <circle cx="13" cy="13" r="5.5" fill="#f59e0b" />
                <text x="22" y="17" fill="#fff" fontSize="8.5" fontWeight="600" fontFamily="Lexend,sans-serif">En attente</text>
                <text x="9" y="36" fill="rgba(255,255,255,0.65)" fontSize="8" fontFamily="Lexend,sans-serif">3 inscriptions</text>
            </g>
        </svg>
    );
}
