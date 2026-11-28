"use client";

import { useState } from "react";
import { Post } from "../../posts";
import Newsletter from "../../components/newsletter";
import SiteNav from "../../components/site-nav";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  return (
    <button className="share-button" onClick={handleShare}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16">
        <path d="M18 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
      </svg>
      {copied ? "URL copied" : "Share"}
    </button>
  );
}

export default function PostContent({
  post,
  recentPosts,
  latestSlug,
}: {
  post: Post;
  recentPosts: Post[];
  latestSlug: string;
}) {
  return (
    <main>
      <SiteNav latestHref={`/posts/${latestSlug}`} contactHref="/#about" />

      <article className="post-page">
        <header className="post-page-header">
          <h1>{post.title}</h1>
          <p className="post-page-excerpt">{post.excerpt}</p>
          <div className="post-page-meta-row">
            <div className="post-page-meta">
              <span>{post.date}</span>
              <span>{post.readTime}</span>
            </div>
            <ShareButton />
          </div>
        </header>
        <div className="post-page-body">
          {post.content.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>

      <section className="recent-section post-page-recent" id="archive">
        <div className="section-heading">
          <h2>Recent posts</h2>
          <a className="text-link" href="/archive">
            View all posts
          </a>
        </div>
        <div className="post-grid">
          {recentPosts.map((recentPost) => (
            <article
              className={`post-card font-${recentPost.fontColor}`}
              key={recentPost.slug}
            >
              <div className={`post-art ${recentPost.accent}`}>
                <div className="post-art-meta">
                  <span>{recentPost.date}</span>
                  <span>{recentPost.readTime}</span>
                </div>
                <h3>{recentPost.title}</h3>
                <p>{recentPost.excerpt}</p>
                <a className="read-link" href={`/posts/${recentPost.slug}`}>
                  Read the post <span className="arrow-text">›</span>
                </a>
              </div>
            </article>
          ))}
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
