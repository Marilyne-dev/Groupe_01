<?php

namespace App\Http\Controllers;

use App\Models\Logbook; // Importe tes modèles !
use App\Models\Evaluation;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Illuminate\Support\Str;

class AttendanceController extends Controller
{
    // 1. Créer une séance (Action Responsable)
    public function createSession(Request $request) {
        $request->validate([
            'titre_cours' => 'required|string',
            'chapitre_etudie' => 'required|string',
            'resume' => 'required|string',
            'responsable_id' => 'required|uuid',
        ]);

        $session = Logbook::create([
            'id' => (string) Str::uuid(), // Si tu utilises des UUID
            'titre_cours' => $request->titre_cours,
            'chapitre_etudie' => $request->chapitre_etudie,
            'resume' => $request->resume,
            'responsable_id' => $request->responsable_id,
            'date_cours' => Carbon::now(),
        ]);

        return response()->json(['message' => 'Cahier de texte mis à jour !', 'session' => $session]);
    }

    // FONCTION POUR SAUVEGARDER L'AVIS ET LE COMMENTAIRE
    public function submitEvaluation(Request $request) {
        $request->validate([
            'logbook_id' => 'required',
            'note' => 'required|integer|between:1,5',
            'commentaire' => 'nullable|string'
        ]);

        try {
            Evaluation::create([
                'logbook_id' => $request->logbook_id,
                'note' => $request->note,
                'commentaire' => $request->commentaire
            ]);

            return response()->json(['success' => true, 'message' => 'Avis enregistré !']);
        } catch (\Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], 500);
        }
    }

    public function getHistory() {
        return Logbook::orderBy('created_at', 'desc')->get();
    }
    // Validation par le prof
public function validateSession(Request $request, $id) {
    $request->validate([
        'signature' => 'required|image|mimes:png,jpg,jpeg|max:2048'
    ]);

    $path = $request->file('signature')->store('signatures', 'public');

    $logbook = Logbook::find($id);
    $logbook->update([
        'signature_path' => $path,
        'est_valide' => true
    ]);

    return response()->json(['message' => 'Séance validée et signée !']);
}
}