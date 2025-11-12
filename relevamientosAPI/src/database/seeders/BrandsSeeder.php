<?php

namespace Database\Seeders;

use App\Models\Brands;
use Illuminate\Database\Seeder;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class BrandsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $csvFile = fopen(base_path("database/data/brands.csv"), "r");
        $firstline = true;
        while (($data = fgetcsv($csvFile, 3000, ";")) !== FALSE) {
            if (!$firstline) {
                if ($data['0'] != '') {
                    $siteCreated = Brands::create([
                        'name' => $data['0'],
                        'type' => $data['1'],
                        'id' => $data['2'],
                    ]);
                }
            }
            $firstline = false;
        }
        fclose($csvFile);
    }
}
