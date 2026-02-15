export interface Complaint {
  id?: number;
  title: string;
  description: string;
  issueType: string;
  status?: string;
  latitude?: number;
  longitude?: number;
  imageUrl?: string;
}
