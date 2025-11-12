<?php

namespace Database\Seeders;

use App\Models\Competitors;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CompetitorsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $csvFile = fopen(base_path("database/data/competitors.csv"), "r");
        $firstline = true;
        while (($data = fgetcsv($csvFile, 3000, ";")) !== FALSE) {
            if (!$firstline) {
                if ($data['0'] != '') {
                    $siteCreated = Competitors::create([
                        "brands_id" => floatval(
                            $data['2']
                        ),
                        "sites_id" => floatval($data['3']),
                        "name" => $data['0'],
                        "address" => $data['1']
                    ]);
                }
            }
            $firstline = false;
        }
        fclose($csvFile);
    }
}
