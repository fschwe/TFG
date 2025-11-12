<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Articles extends Model
{
    use HasFactory;
    protected $fillable = [
        'sku',
        'name',
    ];

    public function prices()
    {
        return $this->hasMany(Prices::class);
    }
    public function brandsHasArticle()
    {
        return $this->hasMany(BrandHasArticle::class);
    }
}
