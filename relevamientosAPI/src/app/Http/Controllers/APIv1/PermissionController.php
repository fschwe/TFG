<?php

namespace App\Http\Controllers\APIv1;

use App\Models\User;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;
use App\Http\Controllers\Controller;

class PermissionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::all()->each(function ($user) {
            $user->getRoleNames();
            $user->getPermissionsViaRoles();
        });
        return response([
            'data' => $users,
            'message' => 'Retrieved successfully'
        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->all();
        return response([
            'data' => $data,
            'message' => 'Created successfully',
            'status' => 201
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $user = User::find($id);
        $user->getRoleNames();
        $user->getPermissionsViaRoles();
        return response([
            'data' => $user,
            'message' => 'Retrieved successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, Request $request)
    {
        $data = $request->all();
        $user = User::find($id);
        $user->syncRoles([]);
        foreach ($data['roles'] as $newRole) {
            $role = Role::findByName($newRole, "web");
            $user->assignRole($role);
        }
        return response([
            'data' =>  $data,
            'message' => 'Updated successfully',
            'status' => 200
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        //
    }
    public function getRoles()
    {
        $roles = Role::all();
        return response([
            'data' => $roles,
            'message' => 'Retrieved successfully',
            'status' => 200
        ], 200);
    }
}
