import { createClient } from "@sanity/client";
import type { SanityImageSource } from "@sanity/image-url";
import { createImageUrlBuilder } from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});

export const urlFor = (asset: SanityImageSource) => {
  return createImageUrlBuilder(sanityClient).image(asset);
};
