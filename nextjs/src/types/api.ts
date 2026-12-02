export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
  updated_at: string;
}

export interface Post {
  id: number;
  user_id: number;
  title: string;
  content: string;
  user?: User;
  created_at: string;
  updated_at: string;
}

export interface PaginationLinks {
  first: string | null;
  last: string | null;
  prev: string | null;
  next: string | null;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  path: string;
  per_page: number;
  to: number | null;
  total: number;
}

export interface PaginatedPostsResponse {
  data: Post[];
  links: PaginationLinks;
  meta: PaginationMeta;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface SinglePostResponse {
  message?: string;
  data: Post;
}

export interface ProfileResponse {
  data: User;
}

export interface ActionState {
  error?: string;
  fieldErrors?: Record<string, string[]>;
  values?: Record<string, string>;
}
