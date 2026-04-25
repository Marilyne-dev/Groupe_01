<?php
use App\Http\Controllers\StudentController;
use App\Http\Controllers\AttendanceController;
use Illuminate\Support\Facades\Route;

// --- ROUTES ÉTUDIANT ---
Route::get('/student/attendance/{id}', [StudentController::class, 'getMyAttendance']);

// --- ROUTES RESPONSABLE (SCANNER) ---
// Récupérer les séances de cours pour savoir quoi scanner
Route::get('/sessions/active', [AttendanceController::class, 'getActiveSessions']);

// Envoyer le résultat du scan
Route::post('/attendance/scan', [AttendanceController::class, 'scanPresence']);

// Pour le Responsable : Créer une séance
Route::post('/sessions/create', [AttendanceController::class, 'createSession']);

// Pour l'Étudiant : Laisser une évaluation
Route::post('/evaluations/submit', [AttendanceController::class, 'submitEvaluation']);

// Pour récupérer les dernières sessions (historique)
Route::get('/sessions/history', [AttendanceController::class, 'getHistory']);