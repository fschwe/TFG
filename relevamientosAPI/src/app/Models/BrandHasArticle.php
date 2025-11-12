<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class BrandHasArticle extends Model
{
    use HasFactory;

    protected $fillable = [
        'brands_id',
        'articles_id'
    ];
    public function brands()
    {
        return $this->belongsTo(Brands::class);
    }
    public function articles()
    {
        return $this->hasMany(Articles::class);
    }
}
