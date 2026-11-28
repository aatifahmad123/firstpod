import { notFound } from "next/navigation";
import { posts } from "../../posts";
import PostContent from "./post-content";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  const recentPosts = posts
    .filter((item) => item.slug !== post?.slug)
    .slice(0, 3);

  if (!post) {
    notFound();
  }

  return (
    <PostContent
      post={post}
      recentPosts={recentPosts}
      latestSlug={posts[0].slug}
    />
  );
}
