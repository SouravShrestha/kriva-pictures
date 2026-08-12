export interface GalleryEventCover {
  publicId: string;
  secureUrl: string;
}

export interface GalleryEventConfig {
  slug: string;
  name: string;
  date: string;
  order: number;
  folder: string;
  cover: GalleryEventCover;
}

export interface GalleryCategoryConfig {
  slug: string;
  name: string;
  cloudinaryFolder: string;
  order: number;
  events: GalleryEventConfig[];
}

export interface GalleryEvent extends Omit<GalleryEventConfig, "order" | "folder" | "cover"> {
  coverImage: string;
}

export interface GalleryCategory extends Omit<GalleryCategoryConfig, "events" | "order"> {
  coverImage: string;
  events: GalleryEvent[];
}
