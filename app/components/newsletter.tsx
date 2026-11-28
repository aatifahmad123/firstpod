export default function Newsletter() {
  return (
    <section className="newsletter" id="subscribe">
      <h2>Stay curious.</h2>
      <a 
        href="https://www.instagram.com/first.pod" 
        target="_blank" 
        rel="noopener noreferrer"
        className="instagram-link"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
        Follow us on Instagram
      </a>
    </section>
  );
}
