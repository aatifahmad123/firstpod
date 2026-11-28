"use client";

import { Post } from "../../../posts";
import Newsletter from "../../../components/newsletter";
import SiteNav from "../../../components/site-nav";

const POSTS_PER_PAGE = 10;

interface ArchiveContentProps {
  posts: Post[];
  paginatedPosts: Post[];
  pageNumber: number;
  totalPages: number;
  latestSlug: string;
}

export default function ArchiveContent({
  paginatedPosts,
  pageNumber,
  totalPages,
  latestSlug,
}: ArchiveContentProps) {
  return (
    <main>
      <SiteNav latestHref={`/posts/${latestSlug}`} contactHref="/#about" />
      <section className="archive-page">
        <div className="archive-heading">
          <h1>All posts</h1>
          <div className="archive-nav">
            {pageNumber > 1 ? (
              <a href={`/archive/page/${pageNumber - 1}`} className="archive-nav-btn">
                ‹
              </a>
            ) : (
              <span className="archive-nav-btn disabled">‹</span>
            )}
            {pageNumber < totalPages ? (
              <a href={`/archive/page/${pageNumber + 1}`} className="archive-nav-btn">
                ›
              </a>
            ) : (
              <span className="archive-nav-btn disabled">›</span>
            )}
          </div>
        </div>
        <div className="archive-grid">
          {paginatedPosts.map((post) => (
            <article
              className={`archive-card ${post.accent} font-${post.fontColor}`}
              key={post.slug}
            >
              <div className="archive-card-top">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              <a className="read-link" href={`/posts/${post.slug}`}>
                Read the post <span className="arrow-text">›</span>
              </a>
            </article>
          ))}
        </div>

        <div className="pagination-bottom">
          <span className="pagination-info">
            Page {pageNumber} of {totalPages}
          </span>
          <div className="pagination-numbers">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <a
                key={page}
                href={`/archive/page/${page}`}
                className={`pagination-number ${
                  page === pageNumber ? "active" : ""
                }`}
              >
                {page}
              </a>
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
      <footer id="about">
        <span>© 2026 Firstpod</span>
        <span>Made with intention</span>
        <a href="mailto:jammyjellyfish26@proton.me">
          jammyjellyfish26@proton.me
        </a>
      </footer>
    </main>
  );
}
