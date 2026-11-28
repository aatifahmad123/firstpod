import { notFound } from "next/navigation";
import { posts } from "../../../posts";
import ArchiveContent from "./archive-content";

const POSTS_PER_PAGE = 10;

export function generateStaticParams() {
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  return Array.from({ length: totalPages }, (_, i) => ({
    number: String(i + 1),
  }));
}

interface PageProps {
  params: Promise<{ number: string }>;
}

export default async function ArchivePageNumber({ params }: PageProps) {
  const { number } = await params;
  const pageNumber = parseInt(number);
  
  // Sort posts by date (most recent first)
  const sortedPosts = [...posts].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  const totalPages = Math.ceil(sortedPosts.length / POSTS_PER_PAGE);

  if (pageNumber < 1 || pageNumber > totalPages) {
    notFound();
  }

  const startIndex = (pageNumber - 1) * POSTS_PER_PAGE;
  const endIndex = startIndex + POSTS_PER_PAGE;
  const paginatedPosts = sortedPosts.slice(startIndex, endIndex);

  return (
    <ArchiveContent
      posts={sortedPosts}
      paginatedPosts={paginatedPosts}
      pageNumber={pageNumber}
      totalPages={totalPages}
      latestSlug={sortedPosts[0].slug}
    />
  );
}
