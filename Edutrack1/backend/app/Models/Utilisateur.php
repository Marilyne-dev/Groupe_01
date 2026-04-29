<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Utilisateur extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $table = 'utilisateurs';

    protected $fillable = [
        'nom_complet',
        'email',
        'mot_de_passe',
        'role',
        'matricule',
        'code_qr',
        'est_valide',
        'telephone'
    ];

    protected $hidden = [
        'mot_de_passe',
        'remember_token',
    ];

    // Relations
    public function classes()
    {
        return $this->belongsToMany(Classe::class, 'etudiant_classe', 'etudiant_id', 'classe_id')
                    ->withPivot('est_delegue');
    }

    public function cours_crees()
    {
        return $this->hasMany(Cours::class, 'cree_par');
    }

    public function cours_valides()
    {
        return $this->hasMany(Cours::class, 'valide_par');
    }

    public function presences()
    {
        return $this->hasMany(Presence::class, 'etudiant_id');
    }
}