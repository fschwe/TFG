<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;

use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        $this->call([
            SitesSeeder::class,
            BrandsSeeder::class,
            ArticlesSeeder::class,
            UserSeeder::class,
            CompetitorsSeeder::class,
            BransHasArticleSeeder::class,
            AuthSeeder::class,
        ]);
        if (env('local') !== 'production') {
            $this->call([
                SurveysSeeder::class,
                PricesSeeder::class,
            ]);
        }

        // \App\Models\User::factory(10)->create();

        // \App\Models\User::factory()->create([
        //     'name' => 'Test User',
        //     'email' => 'test@example.com',
        // ]);
    }
}
