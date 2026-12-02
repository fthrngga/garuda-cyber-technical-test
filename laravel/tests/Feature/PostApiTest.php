<?php

namespace Tests\Feature;

use App\Models\Post;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PostApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_all_post_endpoints_require_authentication(): void
    {
        $this->getJson('/api/posts')->assertUnauthorized();
        $this->getJson('/api/posts/1')->assertUnauthorized();
        $this->postJson('/api/posts', ['title' => 'Test', 'content' => 'Konten percobaan minimal sepuluh karakter.'])->assertUnauthorized();
        $this->putJson('/api/posts/1', ['title' => 'Edit', 'content' => 'Konten ubah minimal sepuluh karakter.'])->assertUnauthorized();
        $this->deleteJson('/api/posts/1')->assertUnauthorized();
    }

    public function test_authenticated_user_can_list_posts_with_server_side_pagination(): void
    {
        $user = User::factory()->create();
        Post::factory()->count(15)->for($user)->create();

        Sanctum::actingAs($user);

        $this->getJson('/api/posts?page=1')
            ->assertOk()
            ->assertJsonCount(10, 'data')
            ->assertJsonPath('meta.current_page', 1)
            ->assertJsonPath('meta.last_page', 2)
            ->assertJsonPath('meta.per_page', 10)
            ->assertJsonPath('meta.total', 15)
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'user_id', 'title', 'content', 'user' => ['id', 'name', 'email'], 'created_at', 'updated_at'],
                ],
                'links' => ['first', 'last', 'prev', 'next'],
                'meta' => ['current_page', 'last_page', 'per_page', 'total'],
            ]);

        $this->getJson('/api/posts?page=2')
            ->assertOk()
            ->assertJsonCount(5, 'data')
            ->assertJsonPath('meta.current_page', 2);

        $this->getJson('/api/posts?per_page=5')
            ->assertOk()
            ->assertJsonCount(5, 'data')
            ->assertJsonPath('meta.per_page', 5)
            ->assertJsonPath('meta.last_page', 3);
    }

    public function test_authenticated_user_can_view_post_detail_and_receives_404_when_missing(): void
    {
        $author = User::factory()->create();
        $viewer = User::factory()->create();
        $post = Post::factory()->for($author)->create([
            'title' => 'Judul Post Detail',
        ]);

        Sanctum::actingAs($viewer);

        $this->getJson('/api/posts/'.$post->id)
            ->assertOk()
            ->assertJsonPath('data.id', $post->id)
            ->assertJsonPath('data.title', 'Judul Post Detail')
            ->assertJsonPath('data.user.id', $author->id);

        $this->getJson('/api/posts/999999')->assertNotFound();
    }

    public function test_authenticated_user_can_create_post_and_validation_returns_422(): void
    {
        $user = User::factory()->create();
        Sanctum::actingAs($user);

        $this->postJson('/api/posts', [
            'title' => 'Membangun REST API dengan Laravel',
            'content' => 'Artikel teknis membahas implementasi Sanctum dan Repository Pattern pada Laravel.',
        ])
            ->assertCreated()
            ->assertJsonPath('data.user_id', $user->id)
            ->assertJsonPath('data.title', 'Membangun REST API dengan Laravel');

        $this->assertDatabaseHas('posts', [
            'user_id' => $user->id,
            'title' => 'Membangun REST API dengan Laravel',
        ]);

        $this->postJson('/api/posts', [
            'title' => 'Hi',
            'content' => 'Pendek',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['title', 'content']);
    }

    public function test_only_owner_can_update_post_with_proper_status_codes(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();
        $post = Post::factory()->for($owner)->create([
            'title' => 'Judul Lama',
            'content' => 'Konten lama yang sudah tersimpan sebelumnya.',
        ]);

        Sanctum::actingAs($otherUser);
        $this->putJson('/api/posts/'.$post->id, [
            'title' => 'Coba Edit Orang Lain',
            'content' => 'Konten perubahan dari user yang bukan pemilik.',
        ])->assertForbidden();

        Sanctum::actingAs($owner);
        $this->putJson('/api/posts/999999', [
            'title' => 'Tidak Ada',
            'content' => 'Konten untuk post yang tidak ditemukan.',
        ])->assertNotFound();

        $this->putJson('/api/posts/'.$post->id, [
            'title' => 'ab',
            'content' => 'pendek',
        ])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['title', 'content']);

        $this->putJson('/api/posts/'.$post->id, [
            'title' => 'Judul Terbaru',
            'content' => 'Konten terbaru milik pemilik post yang berhasil diperbarui.',
        ])
            ->assertOk()
            ->assertJsonPath('data.title', 'Judul Terbaru');

        $this->assertDatabaseHas('posts', [
            'id' => $post->id,
            'title' => 'Judul Terbaru',
        ]);
    }

    public function test_only_owner_can_delete_post_with_proper_status_codes(): void
    {
        $owner = User::factory()->create();
        $otherUser = User::factory()->create();
        $post = Post::factory()->for($owner)->create();

        Sanctum::actingAs($otherUser);
        $this->deleteJson('/api/posts/'.$post->id)->assertForbidden();
        $this->assertDatabaseHas('posts', ['id' => $post->id]);

        Sanctum::actingAs($owner);
        $this->deleteJson('/api/posts/999999')->assertNotFound();

        $this->deleteJson('/api/posts/'.$post->id)
            ->assertOk()
            ->assertJson(['message' => 'Post berhasil dihapus.']);

        $this->assertDatabaseMissing('posts', ['id' => $post->id]);
    }
}
