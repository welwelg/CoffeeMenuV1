<?php
namespace App\Http\Controllers;

use App\Models\CoffeeMenu;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class CoffeeMenuController extends Controller
{
    public function dashboard()
    {
        $coffeemenu  = CoffeeMenu::all();
        $totalOrders = 150;        // You can replace this with actual data from your orders table
        $totalSales  = 2500.50;    // You can replace this with actual data from your orders table
        $bestSeller  = 'Espresso'; // You can replace this with actual data from your orders table

        return Inertia::render('dashboard', compact('coffeemenu', 'totalOrders', 'totalSales', 'bestSeller'));
    }

    public function index()
    {
        $coffeemenu = CoffeeMenu::all();
        return Inertia::render('CoffeeMenu/Index', compact('coffeemenu'));
    }

    public function create()
    {
        return Inertia::render('CoffeeMenu/Create');
    }

    public function store(Request $request)
    {
        // Validate with unique constraint for name
        $validated = $request->validate([
            'name'        => [
                'required',
                'string',
                'max:255',
                Rule::unique('coffee_menus', 'name'),
            ],
            'price'       => 'required|numeric|min:0',
            'description' => 'required|string|max:255',
            'img'         => 'nullable|image|mimes:jpeg,png,jpg,gif,webp,svg|max:5120',
            'img_url'     => 'nullable|url|max:500',
        ], [
            'name.unique' => 'A coffee with this name already exists. Please choose a different name.',
        ]);

        // Handle file upload or URL
        $imagePath = null;
        if ($request->hasFile('img')) {
            $imagePath = $request->file('img')->store('uploads', 'public');
        } elseif ($request->filled('img_url')) {
            $imagePath = $request->img_url;
        }

        // Create the coffee menu item
        CoffeeMenu::create([
            'name'        => $validated['name'],
            'price'       => $validated['price'],
            'description' => $validated['description'],
            'img'         => $imagePath,
        ]);

        return redirect()
            ->route('coffee-menu.index')
            ->with('message', 'Coffee added successfully!');
    }

    public function show(CoffeeMenu $coffeemenu)
    {
        return Inertia::render('CoffeeMenu/Show', compact('coffeemenu'));
    }

    public function edit(CoffeeMenu $coffeemenu)
    {
        return Inertia::render('CoffeeMenu/Edit', compact('coffeemenu'));
    }

    public function update(Request $request, CoffeeMenu $coffeemenu)
    {
        // Validate with unique constraint for name (excluding current record)
        $validated = $request->validate([
            'name'        => [
                'required',
                'string',
                'max:255',
                Rule::unique('coffee_menus', 'name')->ignore($coffeemenu->id),
            ],
            'price'       => 'required|numeric|min:0',
            'description' => 'required|string|max:255',
            'img'         => 'nullable|image|mimes:jpeg,png,jpg,gif,webp,svg|max:5120',
            'img_url'     => 'nullable|url|max:500',
        ], [
            'name.unique' => 'A coffee with this name already exists. Please choose a different name.',
        ]);

        // Store new image if uploaded or URL provided
        $imagePath = $coffeemenu->img;
        if ($request->hasFile('img')) {
            // Delete old image if exists and it's a local file
            if ($imagePath && ! filter_var($imagePath, FILTER_VALIDATE_URL) && Storage::disk('public')->exists($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }
            $imagePath = $request->file('img')->store('uploads', 'public');
        } elseif ($request->filled('img_url')) {
            $imagePath = $request->img_url;
        }

        // Update with validated data
        $coffeemenu->update([
            'name'        => $validated['name'],
            'price'       => $validated['price'],
            'description' => $validated['description'],
            'img'         => $imagePath,
        ]);

        return redirect()
            ->route('coffee-menu.index')
            ->with('message', 'Coffee updated successfully!');
    }

    public function destroy(CoffeeMenu $coffeemenu)
    {
        // Delete associated image file if exists
        if ($coffeemenu->img && Storage::disk('public')->exists($coffeemenu->img)) {
            Storage::disk('public')->delete($coffeemenu->img);
        }

        // Delete the record
        $coffeemenu->delete();

        return redirect()
            ->route('coffee-menu.index')
            ->with('message', 'Coffee deleted successfully!');
    }
}
