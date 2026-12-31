
export interface VisitingTeamMember {
  name: string;
  designation: string;
}

export interface EventRecord {
  id: number;
  title: string;
  short_description: string;
  dates: string;
  location: string;
  images: string[];
  visiting_team: VisitingTeamMember[];
  represented_by: string;
  overview: string;
  highlights: string[];
  linkedin_post_url: string | null;
  icon?: string;
  image_url?: string;
  created_at?: string;
  updated_at?: string;
}
