<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Utilisateur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

class AuthController extends Controller
{
    // Connexion Admin
    public function loginAdmin(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'mot_de_passe' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json(['erreur' => $validator->errors()], 422);
        }

        $utilisateur = Utilisateur::where('email', $request->email)
                                  ->where('role', 'admin')
                                  ->first();

        if (!$utilisateur || !Hash::check($request->mot_de_passe, $utilisateur->mot_de_passe)) {
            return response()->json(['erreur' => 'Email ou mot de passe incorrect'], 401);
        }

        $token = $utilisateur->createToken('admin-token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'utilisateur' => $utilisateur,
            'token' => $token
        ]);
    }

    // Connexion Enseignant
    public function loginEnseignant(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'mot_de_passe' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json(['erreur' => $validator->errors()], 422);
        }

        $utilisateur = Utilisateur::where('email', $request->email)
                                  ->whereIn('role', ['enseignant'])
                                  ->first();

        if (!$utilisateur || !Hash::check($request->mot_de_passe, $utilisateur->mot_de_passe)) {
            return response()->json(['erreur' => 'Email ou mot de passe incorrect'], 401);
        }

        $token = $utilisateur->createToken('enseignant-token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'utilisateur' => $utilisateur,
            'token' => $token
        ]);
    }

    // Inscription Étudiant
    public function registerEtudiant(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nom_complet' => 'required|string',
            'email' => 'required|email|unique:utilisateurs,email',
            'mot_de_passe' => 'required|min:6',
            'matricule' => 'required|unique:utilisateurs,matricule',
            'telephone' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json(['erreur' => $validator->errors()], 422);
        }

        $utilisateur = Utilisateur::create([
            'nom_complet' => $request->nom_complet,
            'email' => $request->email,
            'mot_de_passe' => Hash::make($request->mot_de_passe),
            'role' => 'etudiant',
            'matricule' => $request->matricule,
            'telephone' => $request->telephone,
            'est_valide' => false,
            'code_qr' => null
        ]);

        return response()->json([
            'message' => 'Inscription réussie. En attente de validation.',
            'utilisateur' => $utilisateur
        ], 201);
    }

    // Connexion Étudiant/Délégué
    public function loginEtudiant(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'mot_de_passe' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json(['erreur' => $validator->errors()], 422);
        }

        $utilisateur = Utilisateur::where('email', $request->email)
                                  ->whereIn('role', ['etudiant', 'delegue'])
                                  ->first();

        if (!$utilisateur || !Hash::check($request->mot_de_passe, $utilisateur->mot_de_passe)) {
            return response()->json(['erreur' => 'Email ou mot de passe incorrect'], 401);
        }

        if (!$utilisateur->est_valide) {
            return response()->json(['erreur' => 'Compte non validé par l\'administrateur'], 403);
        }

        $token = $utilisateur->createToken('etudiant-token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'utilisateur' => $utilisateur,
            'token' => $token
        ]);
    }

    // Déconnexion
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Déconnexion réussie']);
    }

    // Profil utilisateur connecté
    public function profil(Request $request)
    {
        return response()->json($request->user());
    }
}