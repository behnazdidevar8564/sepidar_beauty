export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  price: number;
  regularPrice: number;
  salePrice: number;
  currency: string;
  currencySymbol: string;
  onSale: boolean;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  categories: string[];
  shortDescription: string;
  description: string;
  images: ProductImage[];
  featured: string;
}

export interface PostCategory {
  slug: string;
  name: string;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  date: string;
  dateFa: string;
  modified: string;
  modifiedFa: string;
  categories: PostCategory[];
  image: string;
  readingTime: number;
  words: number;
  sticky: boolean;
}

export interface Category {
  id: number;
  slug: string;
  name: string;
  count: number;
  description: string;
  image: string;
}

export interface ImagePair {
  before: string;
  after: string;
}

export interface ServicePage {
  id: number;
  slug: string;
  title: string;
  heading: string;
  description: string;
  heroImage: string;
  pairs: ImagePair[];
  gallery: string[];
  image: string;
}

export interface GalleryPage {
  slug: string;
  title: string;
  type: "grid" | "beforeafter";
  images: string[];
  pairs: ImagePair[];
}
