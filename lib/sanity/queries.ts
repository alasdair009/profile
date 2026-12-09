import type { SanityImageSource } from "@sanity/image-url";
import type { PortableTextBlock } from "@portabletext/types";

export const GET_ALL_POSTS = `*[_type == "post" && listed == true] | order(publishedAt desc) {
  _id,
  _type,
  _createdAt,
  _updatedAt,
  title,
  slug,
  listed,
  description,
  author->,
  mainImage {
    ...,
    asset->
  },
  categories[]->,
  publishedAt,
  body
}`;

export const GET_POSTS_BY_CAT = `*[_type == "post" && listed == true && "$cat" in categories[]->title] | order(publishedAt desc) {
  _id,
  _type,
  _createdAt,
  _updatedAt,
  title,
  slug,
  listed,
  description,
  author->,
  mainImage {
    ...,
    asset->
  },
  categories[]->,
  publishedAt,
  body
}
`;

export type Post = {
  _id: string;
  _updatedAt: string;
  title: string;
  slug: {
    current: string;
  };
  listed: boolean;
  description: string;
  categories: string[];
  publishedAt: string;
  mainImage: {
    asset: SanityImageSource;
  };
  body: PortableTextBlock[];
};

export const GET_ALL_ROLLERCOASTERS = `*[_type == "rollercoasters"] | order(firstRidden desc) {
  _id,
  _type,
  _createdAt,
  _updatedAt,
  title,
  speed,
  height,
  length,
  firstRidden,
  inversions,
  coords,
  themeparks,
  "themeparkTitle": themeparks->title,
  "themeparkCountry": themeparks->country,
  "themeparkLogo": themeparks->logo,
  "themeparkcoords": themeparks->coords,
}`;

export const GET_ROLLERCOASTER_COUNT = `count(*[_type == "rollercoasters"])`;

export const GET_ALL_PARKS = `*[_type == "themeparks"] | order(title asc) {
  _id,
  _type,
  _createdAt,
  _updatedAt,
  title,
  country,
  coords,
}`;
