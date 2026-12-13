export interface Collection {
  _id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  createdAt: string;
}

export interface Gallery {
  image?: string;
  side1: string;
  side2: string;
  side3: string;
}

/** Item as stored in MongoDB (admin side). */
export interface ItemDetail {
  _id: string;
  name: string;
  description: string;
  imageUrl: string;
  categoryId?: string;
  createdAt: string;
  articleCode: string;
  grossWeight: string;
  netWeight: string;
  designName: string;
  purity: string;
  gallery: Gallery;
}

/** Item normalised for the public storefront. */
export interface Product {
  /** Unique database id (article codes can repeat). */
  id: string;
  articleCode: string;
  grossWeight: string;
  netWeight: string;
  designName: string;
  purity: string;
  gallery: { image: string; side1: string; side2: string; side3: string };
}

export type ImageSlot = "main" | "side1" | "side2" | "side3";
