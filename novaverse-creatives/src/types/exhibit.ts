export interface Metadata {
  role: string;
  duration: string;
  software: string[];
  focus: string[];
  status: string;
  year: number;
}

export interface HeroMedia {
  type: "image" | "video";
  src: string;
  alt: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  size?: "small" | "large";
}

export interface ExhibitBlock {

  type:
    | "image"
    | "gallery"
    | "compare"
    | "quote"
    | "text"
    | "video";

  title?: string;

  description?: string;

  images?: GalleryImage[];

  quote?: string;

}

export interface Study {

  number: string;

  title: string;

  subtitle: string;

  layout: "editorial" | "gallery" | "compare" | "timeline";

  featured?: boolean;

  blocks: ExhibitBlock[];
  
}

export interface Exhibit {

  id:string;

  slug:string;

  title:string;

  category:string;

  year:number;

  descriptions:{

    short:string;

    medium:string;

    long:string;

  };

  hero:HeroMedia;

  metadata:Metadata;

  studies:Study[];

  thesis: Thesis;

}

export interface Thesis {
  id: string;
  label: string;
  statement: string;
}