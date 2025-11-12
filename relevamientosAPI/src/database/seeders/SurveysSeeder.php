<?php

namespace Database\Seeders;

use App\Models\Surveys;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class SurveysSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $csvFile = fopen(base_path("database/data/surveys.csv"), "r");
        $firstline = true;
        while (($data = fgetcsv($csvFile, 3000, ";")) !== FALSE) {
            if (!$firstline) {
                if ($data['0'] != '') {
                    $siteCreated = Surveys::create([
                        'competitors_id' => intval($data['0']),
                        'user_id' => intval($data['1']),
                        'id' => intval($data['2']),
                    ]);
                }
            }
            $firstline = false;
        }
        fclose($csvFile);
    }
}
