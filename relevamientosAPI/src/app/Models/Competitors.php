<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Competitors extends Model
{
    use HasFactory;
    protected $fillable = [
        'name',
        'address',
        'brands_id',
        'sites_id',
        'latitude',
        'longitude'
    ];
    public function brand()
    {
        return $this->belongsTo(Brands::class);
    }
}
