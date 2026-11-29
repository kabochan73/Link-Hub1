<?php

namespace App\Http\Controllers;

use App\Http\Requests\CategoryRequest;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response|RedirectResponse
    {
        $firstCategory = Auth::user()->categories()->oldest('id')->first();

        if ($firstCategory) {
            return redirect()->route('categories.show', $firstCategory);
        }

        return Inertia::render('Categories/Show', [
            'categories' => Auth::user()->categories()->oldest('id')->get(['id', 'name']),
            'category' => null,
        ]);
    }

    public function show(Category $category): Response
    {
        Gate::authorize('view', $category);

        return Inertia::render('Categories/Show', [
            'categories' => Auth::user()->categories()->oldest('id')->get(['id', 'name']),
            'category' => $category->load('links'),
        ]);
    }

    public function store(CategoryRequest $request): RedirectResponse
    {
        $category = Auth::user()->categories()->create($request->validated());

        return redirect()->route('categories.show', $category);
    }

    public function update(CategoryRequest $request, Category $category): RedirectResponse
    {
        Gate::authorize('update', $category);

        $category->update($request->validated());

        return redirect()->route('categories.show', $category);
    }

    public function destroy(Category $category): RedirectResponse
    {
        Gate::authorize('delete', $category);

        $category->delete();

        return redirect()->route('categories.index');
    }
}
