<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Utilisateur;
use App\Models\Classe;
use App\Models\Matiere;
use App\Models\Cours;
use App\Models\MesCoursPersonnel;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
{
    public function dashboard()
    {
        return response()->json([
            'stats' => [
                'etudiants' => Utilisateur::whereIn('role', ['etudiant', 'delegue'])->count(),
                'enseignants' => Utilisateur::where('role', 'enseignant')->count(),
                'classes' => Classe::count(),
                'matieres' => Matiere::count(),
            ],
            'etudiants_en_attente' => Utilisateur::where('role', 'etudiant')
                                                  ->where('est_valide', false)
                                                  ->count(),
            'derniers_inscrits' => Utilisateur::where('role', 'etudiant')
                                              ->latest()
                                              ->take(5)
                                              ->get(['id', 'nom_complet', 'email', 'est_valide', 'created_at'])
        ]);
    }

    public function etudiants()
    {
        $etudiants = Utilisateur::whereIn('role', ['etudiant', 'delegue'])
                                ->orderBy('created_at', 'desc')
                                ->get(['id', 'nom_complet', 'email', 'matricule', 'est_valide', 'created_at']);
        return response()->json($etudiants);
    }

    public function validerEtudiant($id)
    {
        $etudiant = Utilisateur::find($id);
        if (!$etudiant) return response()->json(['erreur' => 'Etudiant introuvable'], 404);
        $etudiant->est_valide = true;
        $etudiant->save();
        return response()->json(['message' => 'Etudiant valide avec succes']);
    }

    public function bloquerEtudiant($id)
    {
        $etudiant = Utilisateur::find($id);
        if (!$etudiant) return response()->json(['erreur' => 'Etudiant introuvable'], 404);
        $etudiant->est_valide = false;
        $etudiant->save();
        return response()->json(['message' => 'Etudiant bloque']);
    }

    public function enseignants()
    {
        return response()->json(Utilisateur::where('role', 'enseignant')->get(['id', 'nom_complet', 'email']));
    }

    public function creerEnseignant(Request $request)
    {
        $request->validate([
            'nom_complet' => 'required|string',
            'email' => 'required|email|unique:utilisateurs,email',
            'mot_de_passe' => 'required|min:6',
            'telephone' => 'nullable|string'
        ]);
        $enseignant = Utilisateur::create([
            'nom_complet' => $request->nom_complet,
            'email' => $request->email,
            'mot_de_passe' => Hash::make($request->mot_de_passe),
            'role' => 'enseignant',
            'telephone' => $request->telephone,
            'est_valide' => true
        ]);
        return response()->json(['message' => 'Enseignant cree avec succes', 'enseignant' => $enseignant], 201);
    }

    public function classes()
    {
        return response()->json(Classe::orderBy('created_at', 'desc')->get());
    }

    public function creerClasse(Request $request)
    {
        $request->validate(['nom' => 'required|string|unique:classes,nom', 'annee_academique' => 'nullable|string']);
        $classe = Classe::create(['nom' => $request->nom, 'annee_academique' => $request->annee_academique]);
        return response()->json(['message' => 'Classe creee avec succes', 'classe' => $classe], 201);
    }

    public function matieres()
    {
        return response()->json(Matiere::orderBy('created_at', 'desc')->get());
    }

    public function creerMatiere(Request $request)
    {
        $request->validate([
            'nom' => 'required|string|unique:matieres,nom',
            'code' => 'required|string|unique:matieres,code',
            'description' => 'nullable|string',
            'total_chapitres' => 'nullable|integer'
        ]);
        $matiere = Matiere::create($request->all());
        return response()->json(['message' => 'Matiere creee avec succes', 'matiere' => $matiere], 201);
    }

    public function assignerEnseignant(Request $request)
    {
        $request->validate([
            'enseignant_id' => 'required|exists:utilisateurs,id',
            'matiere_id' => 'required|exists:matieres,id',
            'classe_id' => 'required|exists:classes,id'
        ]);
        $enseignant = Utilisateur::find($request->enseignant_id);
        if ($enseignant->role !== 'enseignant') return response()->json(['erreur' => 'Cet utilisateur n\'est pas un enseignant'], 400);
        $existe = DB::table('enseignant_matiere_classe')->where('enseignant_id', $request->enseignant_id)->where('matiere_id', $request->matiere_id)->where('classe_id', $request->classe_id)->exists();
        if ($existe) return response()->json(['erreur' => 'Cette assignation existe deja'], 400);
        DB::table('enseignant_matiere_classe')->insert(['enseignant_id' => $request->enseignant_id, 'matiere_id' => $request->matiere_id, 'classe_id' => $request->classe_id, 'created_at' => now(), 'updated_at' => now()]);
        return response()->json(['message' => 'Enseignant assigne avec succes'], 201);
    }

    public function assignations()
    {
        return response()->json(DB::table('enseignant_matiere_classe')->join('utilisateurs', 'enseignant_matiere_classe.enseignant_id', '=', 'utilisateurs.id')->join('matieres', 'enseignant_matiere_classe.matiere_id', '=', 'matieres.id')->join('classes', 'enseignant_matiere_classe.classe_id', '=', 'classes.id')->select('enseignant_matiere_classe.id', 'utilisateurs.nom_complet as enseignant', 'matieres.nom as matiere', 'classes.nom as classe')->get());
    }

    public function coursEnseignant(Request $request)
    {
        $enseignantId = $request->user()->id;
        return response()->json(Cours::whereIn('matiere_id', function($query) use ($enseignantId) {
            $query->select('matiere_id')->from('enseignant_matiere_classe')->where('enseignant_id', $enseignantId);
        })->with(['matiere', 'classe'])->orderBy('date', 'desc')->get());
    }

    public function coursEtudiant(Request $request)
    {
        $classeIds = DB::table('etudiant_classe')->where('etudiant_id', $request->user()->id)->pluck('classe_id');
        return response()->json(Cours::whereIn('classe_id', $classeIds)->where('statut', 'valide')->with(['matiere', 'classe'])->orderBy('date', 'desc')->get());
    }

    public function ajouterEtudiantClasse(Request $request)
    {
        $request->validate(['etudiant_id' => 'required|exists:utilisateurs,id', 'classe_id' => 'required|exists:classes,id']);
        if (DB::table('etudiant_classe')->where('etudiant_id', $request->etudiant_id)->where('classe_id', $request->classe_id)->exists()) return response()->json(['erreur' => 'Etudiant deja dans cette classe'], 400);
        DB::table('etudiant_classe')->insert(['etudiant_id' => $request->etudiant_id, 'classe_id' => $request->classe_id, 'est_delegue' => false, 'created_at' => now(), 'updated_at' => now()]);
        return response()->json(['message' => 'Etudiant ajoute a la classe'], 201);
    }

    public function nommerDelegue(Request $request)
    {
        $request->validate(['etudiant_id' => 'required|exists:utilisateurs,id', 'classe_id' => 'required|exists:classes,id']);
        DB::table('etudiant_classe')->where('classe_id', $request->classe_id)->update(['est_delegue' => false]);
        DB::table('etudiant_classe')->where('etudiant_id', $request->etudiant_id)->where('classe_id', $request->classe_id)->update(['est_delegue' => true]);
        Utilisateur::where('id', $request->etudiant_id)->update(['role' => 'delegue']);
        return response()->json(['message' => 'Delegue nomme avec succes']);
    }

    public function etudiantsClasse($classeId)
    {
        return response()->json(DB::table('etudiant_classe')->join('utilisateurs', 'etudiant_classe.etudiant_id', '=', 'utilisateurs.id')->where('etudiant_classe.classe_id', $classeId)->select('utilisateurs.id', 'utilisateurs.nom_complet', 'utilisateurs.email', 'etudiant_classe.est_delegue')->get());
    }

    public function creerCours(Request $request)
    {
        $request->validate(['matiere_id' => 'required|exists:matieres,id', 'classe_id' => 'required|exists:classes,id', 'date' => 'required|date', 'titre_chapitre' => 'required|string']);
        $cours = Cours::create(array_merge($request->all(), ['statut' => 'soumis', 'cree_par' => $request->user()->id]));
        return response()->json(['message' => 'Cours ajoute au cahier de texte', 'cours' => $cours], 201);
    }

    public function validerCours(Request $request, $id)
    {
        $cours = Cours::find($id);
        if (!$cours) return response()->json(['erreur' => 'Cours introuvable'], 404);
        $cours->update(['statut' => 'valide', 'valide_par' => $request->user()->id, 'date_validation' => now()]);
        if ($request->signature_prof) $cours->signature_prof = $request->signature_prof;
        $cours->save();
        return response()->json(['message' => 'Cours valide avec succes']);
    }

    public function corrigerCours(Request $request, $id)
    {
        $cours = Cours::find($id);
        if (!$cours) return response()->json(['erreur' => 'Cours introuvable'], 404);
        $cours->update(array_merge($request->only(['titre_chapitre', 'numero_chapitre', 'resume']), ['statut' => 'corrige']));
        return response()->json(['message' => 'Cours corrige']);
    }

    public function noterCours(Request $request)
    {
        $request->validate(['cours_id' => 'required|exists:cours,id', 'note_clarte' => 'required|integer|min:1|max:5', 'note_contenu' => 'required|integer|min:1|max:5', 'note_supports' => 'required|integer|min:1|max:5', 'commentaire' => 'nullable|string']);
        $cours = Cours::find($request->cours_id);
        if ($cours->statut !== 'valide') return response()->json(['erreur' => 'Ce cours n\'est pas encore valide'], 400);
        if (DB::table('evaluations')->where('cours_id', $request->cours_id)->where('etudiant_id', $request->user()->id)->exists()) return response()->json(['erreur' => 'Vous avez deja note ce cours'], 400);
        DB::table('evaluations')->insert(['cours_id' => $request->cours_id, 'etudiant_id' => $request->user()->id, 'note_clarte' => $request->note_clarte, 'note_contenu' => $request->note_contenu, 'note_supports' => $request->note_supports, 'commentaire' => $request->commentaire, 'est_anonyme' => true, 'created_at' => now(), 'updated_at' => now()]);
        return response()->json(['message' => 'Evaluation enregistree avec succes'], 201);
    }

    public function evaluationsCours($coursId)
    {
        $evaluations = DB::table('evaluations')->where('cours_id', $coursId)->select('note_clarte', 'note_contenu', 'note_supports', 'commentaire', 'created_at')->get();
        return response()->json(['moyennes' => ['clarte' => round($evaluations->avg('note_clarte'), 1), 'contenu' => round($evaluations->avg('note_contenu'), 1), 'supports' => round($evaluations->avg('note_supports'), 1), 'total_evaluations' => $evaluations->count()], 'evaluations' => $evaluations]);
    }

    // QR Code et Présences
    public function genererQRCode(Request $request)
    {
        $user = $request->user();
        $qrData = json_encode([
            'id' => $user->id,
            'matricule' => $user->matricule,
            'nom' => $user->nom_complet
        ]);
        $user->code_qr = $qrData;
        $user->save();
        return response()->json(['qr_code' => $qrData]);
    }

    public function scannerPresence(Request $request)
    {
        $request->validate(['qr_data' => 'required|string', 'cours_id' => 'required|exists:cours,id']);
        $qrData = json_decode($request->qr_data, true);
        if (!$qrData || !isset($qrData['id'])) return response()->json(['erreur' => 'QR Code invalide'], 400);
        if (DB::table('presences')->where('cours_id', $request->cours_id)->where('etudiant_id', $qrData['id'])->exists()) return response()->json(['erreur' => 'Presence deja enregistree'], 400);
        DB::table('presences')->insert(['cours_id' => $request->cours_id, 'etudiant_id' => $qrData['id'], 'statut' => 'present', 'heure_scan' => now(), 'scanne_par' => $request->user()->id, 'est_valide' => true, 'created_at' => now(), 'updated_at' => now()]);
        $etudiant = Utilisateur::find($qrData['id']);
        return response()->json(['message' => 'Presence enregistree', 'etudiant' => $etudiant->nom_complet]);
    }

    public function presencesCours($coursId)
    {
        return response()->json(DB::table('presences')->join('utilisateurs', 'presences.etudiant_id', '=', 'utilisateurs.id')->where('presences.cours_id', $coursId)->select('utilisateurs.nom_complet', 'utilisateurs.matricule', 'presences.statut', 'presences.heure_scan')->get());
    }

    public function marquerAbsents(Request $request)
    {
        $request->validate(['cours_id' => 'required|exists:cours,id']);
        $cours = Cours::find($request->cours_id);
        $etudiantsClasse = DB::table('etudiant_classe')->where('classe_id', $cours->classe_id)->pluck('etudiant_id');
        $presentIds = DB::table('presences')->where('cours_id', $request->cours_id)->pluck('etudiant_id');
        $absents = $etudiantsClasse->diff($presentIds);
        foreach ($absents as $etudiantId) {
            DB::table('presences')->insert(['cours_id' => $request->cours_id, 'etudiant_id' => $etudiantId, 'statut' => 'absent', 'est_valide' => true, 'created_at' => now(), 'updated_at' => now()]);
        }
        return response()->json(['message' => 'Absents marques', 'nb_absents' => $absents->count()]);
    }

    // ─── Mes Cours Personnels ─────────────────────────────────────────────────

    public function mesCours(Request $request)
    {
        $cours = MesCoursPersonnel::where('etudiant_id', $request->user()->id)
            ->orderBy('ordre')
            ->orderBy('created_at', 'desc')
            ->get();
        return response()->json($cours);
    }

    public function creerMonCours(Request $request)
    {
        $request->validate([
            'titre'       => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'couleur'     => 'nullable|string|max:20',
            'icone'       => 'nullable|string|max:50',
            'statut'      => 'nullable|in:a_venir,en_cours,termine',
        ]);

        $maxOrdre = MesCoursPersonnel::where('etudiant_id', $request->user()->id)->max('ordre') ?? -1;

        $cours = MesCoursPersonnel::create([
            'etudiant_id' => $request->user()->id,
            'titre'       => $request->titre,
            'description' => $request->description,
            'couleur'     => $request->couleur ?? '#ffffff',
            'icone'       => $request->icone ?? 'book-open',
            'statut'      => $request->statut ?? 'a_venir',
            'contenu'     => '',
            'ordre'       => $maxOrdre + 1,
        ]);

        return response()->json(['message' => 'Cours créé avec succès', 'cours' => $cours], 201);
    }

    public function modifierMonCours(Request $request, $id)
    {
        $cours = MesCoursPersonnel::where('id', $id)
            ->where('etudiant_id', $request->user()->id)
            ->first();

        if (!$cours) {
            return response()->json(['erreur' => 'Cours introuvable'], 404);
        }

        $request->validate([
            'titre'       => 'sometimes|required|string|max:255',
            'description' => 'nullable|string|max:500',
            'contenu'     => 'nullable|string',
            'statut'      => 'nullable|in:a_venir,en_cours,termine',
            'couleur'     => 'nullable|string|max:20',
            'icone'       => 'nullable|string|max:50',
        ]);

        $cours->update($request->only(['titre', 'description', 'contenu', 'statut', 'couleur', 'icone']));

        return response()->json(['message' => 'Cours mis à jour', 'cours' => $cours]);
    }

    public function supprimerMonCours(Request $request, $id)
    {
        $cours = MesCoursPersonnel::where('id', $id)
            ->where('etudiant_id', $request->user()->id)
            ->first();

        if (!$cours) {
            return response()->json(['erreur' => 'Cours introuvable'], 404);
        }

        $cours->delete();
        return response()->json(['message' => 'Cours supprimé']);
    }
}