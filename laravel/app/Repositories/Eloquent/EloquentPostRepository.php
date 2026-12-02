<?php

namespace App\Repositories\Eloquent;

use App\Models\Post;
use App\Models\User;
use App\Repositories\Contracts\PostRepositoryInterface;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

class EloquentPostRepository implements PostRepositoryInterface
{
    public function paginate(int $perPage = 10): LengthAwarePaginator
    {
        return Post::query()
            ->with('user:id,name,email,created_at,updated_at')
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate($perPage);
    }

    public function findById(int $id): ?Post
    {
        return Post::query()
            ->with('user:id,name,email,created_at,updated_at')
            ->find($id);
    }

    public function createForUser(User $user, array $attributes): Post
    {
        $post = $user->posts()->create($attributes);

        return $post->load('user:id,name,email,created_at,updated_at');
    }

    public function update(Post $post, array $attributes): Post
    {
        $post->update($attributes);

        return $post->refresh()->load('user:id,name,email,created_at,updated_at');
    }

    public function delete(Post $post): void
    {
        $post->delete();
    }
}
