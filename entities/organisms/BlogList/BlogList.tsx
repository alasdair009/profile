import { HTMLAttributes } from "react";
import { Card, ErrorText } from "@/entities";
import { createImageUrlBuilder } from "@sanity/image-url";
import { GET_ALL_POSTS, Post } from "@/lib/sanity/queries";
import type { SanityClient } from "@sanity/client";
import styles from "./BlogList.module.css";
import type { ImageProps } from "next/image";

type BlogListProps = {
  sanityClient: SanityClient;
  imageLoading?: ImageProps["loading"];
} & HTMLAttributes<HTMLDivElement>;

/**
 * Display a list of all the blog articles
 */
export async function BlogList({
  sanityClient,
  imageLoading,
  ...rest
}: BlogListProps) {
  let posts: Post[] = [];
  try {
    posts = await sanityClient.fetch<Post[]>(GET_ALL_POSTS);
  } catch {
    return (
      <ErrorText align="center">
        Sorry - I was unable to get articles at this time.
      </ErrorText>
    );
  }
  return (
    <div className={styles.root} data-testid={BlogList.displayName} {...rest}>
      {posts.map((post) => {
        const postDate = new Date(post.publishedAt);
        return (
          <Card
            key={post.title}
            href={`/blog/${post.slug.current}`}
            title={post.title}
            date={postDate}
            image={createImageUrlBuilder(sanityClient)
              .image(post.mainImage.asset)
              .url()}
            imageAlt={`Image for the ${post.title} article`}
            imageLoading={imageLoading}
          />
        );
      })}
    </div>
  );
}
BlogList.displayName = "BlogList";
