<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class MesCoursPersonnel extends Model
{
    protected $table = 'mes_cours_personnels';

    protected $fillable = [
        'etudiant_id',
        'titre',
        'description',
        'contenu',
        'statut',
        'couleur',
        'icone',
        'ordre',
    ];

    public function etudiant()
    {
        return $this->belongsTo(Utilisateur::class, 'etudiant_id');
    }
}
