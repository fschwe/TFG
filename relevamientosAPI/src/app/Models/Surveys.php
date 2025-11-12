<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Surveys extends Model
{
    use HasFactory;

    protected $fillable = [
        'sites_id',
        'competitors_id',
        'user_id',
    ];

    public function competitor()
    {
        return $this->belongsTo(Competitors::class);
    }
    public function prices()
    {
        return $this->hasMany(Prices::class);
    }
    public function users()
    {
        return $this->belongsTo(User::class);
    }
}
