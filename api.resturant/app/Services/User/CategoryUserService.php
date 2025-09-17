<?php

namespace App\Services\User;

use App\Helpers\HttpResponseHelper;
use App\Models\Category;

class CategoryUserService
{
    // all category get from database 
    public static function getAll()
    {
        try {
            $query = Category::query();
            $categories = $query->get()->where("status", 1);
            return $categories;
        } catch (\Throwable $th) {
            return HttpResponseHelper::errorResponse([$th->getMessage()], 500);
        }
    }
    // show single category 
    public static function showCategory($id)
    {
        try {
            $category = Category::findOrFail($id);
            $cooks = $category->cooks()->paginate(10);
            return [
                'category_id' => $category->category_id,
                'category_name' => $category->category_name,
                'category_image' => $category->category_image,
                'parent_id' => $category->parent_id,
                'status' => $category->status,
                'created_at' => $category->created_at,
                'updated_at' => $category->updated_at,
                'cooks' => $cooks->items(),
                'pagination' => [
                    'current_page' => $cooks->currentPage(), 
                    'last_page' => $cooks->lastPage(),
                    'total_items' => $cooks->total(),
                    'per_page' => $cooks->perPage(),
                    'next_page_url' => $cooks->nextPageUrl(),
                    'prev_page_url' => $cooks->previousPageUrl(),
                ]
            ];
            // return Category::with(['cooks'])->findOrFail($id);
        } catch (\Throwable $th) {
            return HttpResponseHelper::errorResponse([$th->getMessage()], 500);
        }
    }
}
