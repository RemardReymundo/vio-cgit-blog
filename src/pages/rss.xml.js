import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { postSlug } from "../lib/posts";

export async function GET(context) {
  const posts = (await getCollection("posts"))
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());

  return rss({
    title: "vio-cgit-blog",
    description: "notes, logs, fragments",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/posts/${postSlug(post)}/`,
    })),
  });
}
