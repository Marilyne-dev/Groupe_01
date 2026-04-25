<?php
namespace App\Http\Controllers;

use App\Models\Logbook;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StudentController extends Controller
{
    // Récupérer les cours suivis par l'étudiant
    public function getMyAttendance($studentId) {
        return DB::table('attendances')
            ->join('logbooks', 'attendances.logbook_id', '=', 'logbooks.id')
            ->where('attendances.etudiant_id', $studentId)
            ->select('logbooks.titre_cours', 'logbooks.chapitre_etudie', 'attendances.created_at')
            ->get();
    }
}