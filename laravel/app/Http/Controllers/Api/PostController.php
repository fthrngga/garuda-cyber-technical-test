<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Post\StorePostRequest;
use App\Http\Requests\Post\UpdatePostRequest;
use App\Http\Resources\PostResource;
use App\Repositories\Contracts\PostRepositoryInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\Gate;

class PostController extends Controller
{
    public function __construct(
        private readonly PostRepositoryInterface $posts,
    ) {}

    public function index(Request $request): AnonymousResourceCollection
    {
        $requestedPerPage = (int) $request->query('per_page', 10);
        $perPage = in_array($requestedPerPage, [5, 10], true) ? $requestedPerPage : 10;

        return PostResource::collection($this->posts->paginate($perPage));
    }

    public function show(int $id): JsonResponse
    {
        $post = $this->posts->findById($id);

        if (! $post) {
            abort(404, 'Post tidak ditemukan.');
        }

        return response()->json([
            'data' => new PostResource($post),
        ], 200);
    }

    public function store(StorePostRequest $request): JsonResponse
    {
        $post = $this->posts->createForUser($request->user(), $request->validated());

        return response()->json([
            'message' => 'Post berhasil dibuat.',
            'data' => new PostResource($post),
        ], 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $post = $this->posts->findById($id);

        if (! $post) {
            abort(404, 'Post tidak ditemukan.');
        }

        Gate::authorize('update', $post);

        $validated = $request->validate(
            UpdatePostRequest::rulesArray(),
            UpdatePostRequest::messagesArray(),
        );
        $updated = $this->posts->update($post, $validated);

        return response()->json([
            'message' => 'Post berhasil diperbarui.',
            'data' => new PostResource($updated),
        ], 200);
    }

    public function destroy(int $id): JsonResponse
    {
        $post = $this->posts->findById($id);

        if (! $post) {
            abort(404, 'Post tidak ditemukan.');
        }

        Gate::authorize('delete', $post);

        $this->posts->delete($post);

        return response()->json([
            'message' => 'Post berhasil dihapus.',
        ], 200);
    }
}
