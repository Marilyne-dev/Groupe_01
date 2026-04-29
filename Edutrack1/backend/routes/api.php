<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\AdminController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Routes publiques
Route::post('/admin/login', [AuthController::class, 'loginAdmin']);
Route::post('/enseignant/login', [AuthController::class, 'loginEnseignant']);
Route::post('/etudiant/register', [AuthController::class, 'registerEtudiant']);
Route::post('/etudiant/login', [AuthController::class, 'loginEtudiant']);

// Routes protégées
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profil', [AuthController::class, 'profil']);
    
    // Admin
    Route::get('/admin/dashboard', [AdminController::class, 'dashboard']);
    
    // Gestion etudiants
    Route::get('/admin/etudiants', [AdminController::class, 'etudiants']);
    Route::put('/admin/etudiant/{id}/valider', [AdminController::class, 'validerEtudiant']);
    Route::put('/admin/etudiant/{id}/bloquer', [AdminController::class, 'bloquerEtudiant']);
    
    // Gestion enseignants
    Route::get('/admin/enseignants', [AdminController::class, 'enseignants']);
    Route::post('/admin/enseignant/creer', [AdminController::class, 'creerEnseignant']);

    // Gestion classes
    Route::get('/admin/classes', [AdminController::class, 'classes']);
    Route::post('/admin/classe/creer', [AdminController::class, 'creerClasse']);

    // Gestion classe - etudiants
    Route::post('/admin/etudiant/ajouter-classe', [AdminController::class, 'ajouterEtudiantClasse']);
    Route::post('/admin/etudiant/nommer-delegue', [AdminController::class, 'nommerDelegue']);
    Route::get('/admin/classe/{id}/etudiants', [AdminController::class, 'etudiantsClasse']);

    // Gestion matieres
    Route::get('/admin/matieres', [AdminController::class, 'matieres']);
    Route::post('/admin/matiere/creer', [AdminController::class, 'creerMatiere']);

    // Assignation enseignant
    Route::post('/admin/enseignant/assigner', [AdminController::class, 'assignerEnseignant']);
    Route::get('/admin/assignations', [AdminController::class, 'assignations']);

    // Enseignant
    Route::get('/enseignant/cours', [AdminController::class, 'coursEnseignant']);

    // Etudiant
    Route::get('/etudiant/cours', [AdminController::class, 'coursEtudiant']);

    // Cahier de texte
    Route::post('/cours/creer', [AdminController::class, 'creerCours']);
    Route::put('/cours/{id}/valider', [AdminController::class, 'validerCours']);
    Route::put('/cours/{id}/corriger', [AdminController::class, 'corrigerCours']);

    // Evaluations
    Route::post('/cours/noter', [AdminController::class, 'noterCours']);
    Route::get('/cours/{id}/evaluations', [AdminController::class, 'evaluationsCours']);

    // Mes Cours Personnels (carnet personnel de l'étudiant)
    Route::get('/etudiant/mes-cours', [AdminController::class, 'mesCours']);
    Route::post('/etudiant/mes-cours', [AdminController::class, 'creerMonCours']);
    Route::put('/etudiant/mes-cours/{id}', [AdminController::class, 'modifierMonCours']);
    Route::delete('/etudiant/mes-cours/{id}', [AdminController::class, 'supprimerMonCours']);

    // QR Code et Presences
    Route::get('/etudiant/qrcode', [AdminController::class, 'genererQRCode']);
    Route::post('/presence/scanner', [AdminController::class, 'scannerPresence']);
    Route::get('/cours/{id}/presences', [AdminController::class, 'presencesCours']);
    Route::post('/cours/{id}/absents', [AdminController::class, 'marquerAbsents']);
});