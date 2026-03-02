export interface TeamMemberSection {
  title: string;
  items: string[];
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  quote: string;
  image: string | null;
  workedAs: string[];
  sections: TeamMemberSection[];
}