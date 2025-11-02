export interface UploadData {
  image_uuid: string;
  cloudinary_url: string;
  metadata: any;
}

export interface ImageRecord {
  image_uuid: string;
  cloudinary_url: string;
  metadata: any;
  created_at?: string;
}

export interface SearchResult {
  message: string;
  results: ImageRecord[];
}

export type ViewType = 'upload' | 'search';