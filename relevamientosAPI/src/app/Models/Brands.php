<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Brands extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'type'
    ];
    public function BrandHasArticle()
    {
        return $this->hasMany(BrandHasArticle::class);
    }
    public function competitors()
    {
        return $this->hasMany(Competitors::class);
    }
}
