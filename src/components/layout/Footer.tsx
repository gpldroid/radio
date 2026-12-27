const links = [
  { path: "genres/", label: "Music Genres" },
  { path: "about/", label: "About Us" },
  { path: "contact/", label: "Contact Us" },
  { path: "privacy/", label: "Privacy Policy" },
  { path: "terms/", label: "Terms of Use" },
] as const;

export default function Footer({ base = "./" }: { base?: string }) {
  return (
    <footer className="site-credit">
      <nav className="site-info-links" aria-label="Site information">
        {links.map(link => <a key={link.path} href={base + link.path}>{link.label}</a>)}
      </nav>
      <span>© Radio Waves by Imad Limrani</span>
    </footer>
  );
}