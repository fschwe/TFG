<?php

namespace Database\Seeders;

use App\Models\Sites;
use Illuminate\Database\Seeder;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class SitesSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {

        $csvFile = fopen(base_path("database/data/sites.csv"), "r");
        $firstline = true;
        while (($data = fgetcsv($csvFile, 3000, ";")) !== FALSE) {
            if (!$firstline) {
                if ($data['0'] != '') {
                    $siteCreated = Sites::create([
                        'number' => $data['0'],
                        'description' => $data['1']
                    ]);
                }
            }
            $firstline = false;
        }
        fclose($csvFile);
    }
}
