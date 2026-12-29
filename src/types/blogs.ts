export interface BlogRecord {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  blog_type: string;
  read_time: string;
  content: string;
  is_active: number | boolean;
  created_at?: string;
  updated_at?: string;
}

export interface CreateBlogPayload {
  title: string;
  short_description: string;
  blog_type: string;
  read_time: string;
  content: string;
  is_active?: boolean;
}
