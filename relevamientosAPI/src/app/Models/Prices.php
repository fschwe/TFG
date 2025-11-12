<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Validator;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Prices extends Model
{
    use HasFactory;
    protected $fillable = [
        'articles_id',
        'surveys_id',
        'price',
    ];

    public function validatePrices($data)
    {
        foreach ($data as $price) {
            $validated = Validator::make($price, [
                'articles_id' => 'required|integer|exists:articles,id',
            ]);
            if ($validated->fails()) {
                return false;
            }
        }
        return true;
    }
    public function articles()
    {
        return $this->belongsTo(Articles::class);
    }
    public function survey()
    {
        return $this->belongsTo(Surveys::class);
    }
}
