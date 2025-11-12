<?php

namespace App\Http\Controllers\APIv1;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $logindata = $request->validate([
            'username' => 'required',
            'password' => 'required',
        ]);
        if (!auth()->attempt($logindata)) {
            try {
                $response = Http::post(getenv('EXTERNAL_AUTH_EP'), [
                    'Function' => 'Login',
                    'Data' => [
                        'Password' => $logindata['password'],
                        'Username' => $logindata['username']
                    ],
                ]);
                if (isset($response['usrToken'])) {
                    $user = User::where('username', $logindata['username'])->first();
                    if (!$user) {
                        $user = User::create([
                            'username' => $logindata['username'],
                            'password' => Hash::make($logindata['password']),
                            'first_name' => $response['Nombre'],
                            'last_name' => $response['Apellido'],
                            'transfer_token' => $response['usrToken'],
                        ]);
                        $user->assignRole('survey-pollster');
                    }
                    $user->update([
                        'transfer_token' => $response['usrToken'],
                        'password' => Hash::make($logindata['password']),
                    ]);
                    auth()->attempt($logindata);
                } else {
                    return response()->json([
                        'message' =>
                        'Invalid credentials',
                        'status' => 401
                    ], 401);
                }
            } catch (\Exception $e) {
                return response()->json([
                    'message' =>
                    'Invalid credentials',
                    'status' => 401
                ], 401);
            }
        }
        $token = auth()->user()->createToken('authToken')->accessToken;
        $response_array = User::where('username', $logindata['username'])->first()->toArray();
        $response_array['access_token'] = $token;
        return response()->json([
            'data' => $response_array,
            'message' => 'Login successful',
        ], 200);
    }
    public function register(Request $request)
    {
        $request->validate([
            'first_name' => 'max:255',
            'last_name' => 'max:255',
            'email' => 'email|max:255',
            'username' => 'required|max:255|unique:users',
            'password' => 'required|confirmed',
        ]);

        $user = User::create([
            'first_name' => $request->name,
            'last_name' => $request->name,
            'username' => $request->username,
            'transfer_token' => $request->transfer_token,
            'email_verified_at' => now(),
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('authToken')->accessToken;

        return response()->json([
            'token' =>
            $token,
            'status' => 200
        ], 200);
    }

    public function logout(Request $request)
    {
        $request->user()->token()->revoke();

        return response()->json([
            'message' =>
            'Successfully logged out',
            'status' => 200
        ], 200);
    }

    public function userPermissions(Request $request)
    {
        $permissions = $request->user()->getAllPermissions()->pluck('name');
        return response()->json([
            'data' => $permissions,
            'message' => 'Permissions retrieved successfully'
        ], 200);
    }
}
