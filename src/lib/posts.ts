import type { CollectionEntry } from "astro:content";

export function postSlug(post: CollectionEntry<"posts">) {
  return post.id.replace(/\.mdx?$/, "");
}
