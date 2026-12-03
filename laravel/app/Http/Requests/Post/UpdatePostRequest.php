<?php

namespace App\Http\Requests\Post;

use Illuminate\Foundation\Http\FormRequest;

class UpdatePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, array<int, string>>
     */
    public static function rulesArray(): array
    {
        return [
            'title' => ['required', 'string', 'min:3', 'max:255'],
            'content' => ['required', 'string', 'min:10'],
        ];
    }

    /**
     * @return array<string, string>
     */
    public static function messagesArray(): array
    {
        return [
            'title.required' => 'Judul post wajib diisi.',
            'title.min' => 'Judul post minimal 3 karakter.',
            'title.max' => 'Judul post maksimal 255 karakter.',
            'content.required' => 'Konten post wajib diisi.',
            'content.min' => 'Konten post minimal 10 karakter.',
        ];
    }

    /**
     * @return array<string, array<int, string>>
     */
    public function rules(): array
    {
        return self::rulesArray();
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return self::messagesArray();
    }
}
