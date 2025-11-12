<?php

namespace Database\Seeders;

use App\Models\Prices;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PricesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $csvFile = fopen(base_path("database/data/prices.csv"), "r");
        $firstline = true;
        while (($data = fgetcsv($csvFile, 3000, ";")) !== FALSE) {
            if (!$firstline) {
                if ($data['0'] != '') {
                    $siteCreated = Prices::create([
                        'articles_id' => intval($data['0']),
                        'surveys_id' => intval($data['1']),
                        'price' => floatval($data['2'])
                    ]);
                }
            }
            $firstline = false;
        }
        fclose($csvFile);
    }
}
