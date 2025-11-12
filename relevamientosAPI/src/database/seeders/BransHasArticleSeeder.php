<?php

namespace Database\Seeders;

use App\Models\BrandHasArticle;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BransHasArticleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $csvFile = fopen(base_path("database/data/brandhasarticle.csv"), "r");
        $firstline = true;
        while (($data = fgetcsv($csvFile, 3000, ";")) !== FALSE) {
            if (!$firstline) {
                if ($data['0'] != '') {
                    $siteCreated = BrandHasArticle::create([
                        'brands_id' => $data['0'],
                        'articles_id' => $data['1'],
                    ]);
                }
            }
            $firstline = false;
        }
        fclose($csvFile);
    }
}
