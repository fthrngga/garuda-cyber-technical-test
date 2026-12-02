<?php

namespace App\Repositories\Contracts;

use App\Models\Post;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;

interface PostRepositoryInterface
{
    /**
     * @return LengthAwarePaginator<int, Post>
     */
    public function paginate(int $perPage = 10): LengthAwarePaginator;

    public function findById(int $id): ?Post;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function createForUser(User $user, array $attributes): Post;

    /**
     * @param  array<string, mixed>  $attributes
     */
    public function update(Post $post, array $attributes): Post;

    public function delete(Post $post): void;
}
