<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Permission;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {


        $role = Role::create(['name' => 'survey-admin']);

        $role->givePermissionTo(
            [
                Permission::create(['name' => 'add brands']),
                Permission::create(['name' => 'edit brands']),
                Permission::create(['name' => 'remove brands']),

                Permission::create(['name' => 'add competitors']),
                Permission::create(['name' => 'edit competitors']),
                Permission::create(['name' => 'remove competitors']),

                Permission::create(['name' => 'add sites']),
                Permission::create(['name' => 'edit sites']),
                Permission::create(['name' => 'remove sites']),

                Permission::create(['name' => 'add articles']),
                Permission::create(['name' => 'edit articles']),
                Permission::create(['name' => 'remove articles']),

                Permission::create(['name' => 'add surveys']),
                Permission::create(['name' => 'edit surveys']),
                Permission::create(['name' => 'remove surveys']),

                Permission::create(['name' => 'add brand-article']),
                Permission::create(['name' => 'edit brand-article']),
                Permission::create(['name' => 'remove brand-article'])
            ]
        );

        $role = Role::create(['name' => 'survey-pollster']);
        $role->givePermissionTo(
            [
                'add surveys',
                'edit surveys',
                'remove surveys'
            ]
        );
        $user = User::create([
            'username' => "99999997",
            'first_name' => "User",
            'last_name' => "Survey",
            'email' => "otheruser@gmail.com",
            'enabled' => "0",
            'password' => Hash::make('password'),
        ]);
        $user->assignRole('survey-pollster');
        $user = User::create([
            'username' => env('ADMIN_SEED_USER', '99999998'),
            'first_name' => "Usuario",
            'last_name' => "Admistrador",
            'email' => "administrador@gmail.com",
            'enabled' => "1",
            'password' => Hash::make(env('ADMIN_SEED_PASS', 'password')),
        ]);

        $role = Role::create(['name' => 'user-manager']);
        $role->givePermissionTo(
            [
                Permission::create(['name' => 'add user']),
                Permission::create(['name' => 'edit user']),
                Permission::create(['name' => 'remove user'])
            ]
        );
        $role = Role::create(['name' => 'permission-manager']);
        $role->givePermissionTo(
            [
                Permission::create(['name' => 'add permission']),
                Permission::create(['name' => 'edit permission']),
                Permission::create(['name' => 'remove permission'])
            ]
        );

        $role = Role::create(['name' => 'admin']);
        $role->givePermissionTo(Permission::all());

        $user->assignRole('admin');
    }
}
