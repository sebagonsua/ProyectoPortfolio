export default function Footer() {
  return (
    <footer className="site-footer">
      <p>&copy; {new Date().getFullYear()} Sebastián González</p>
      <div className="site-footer__social">
        <a href="mailto:sebagonsua@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/sebastiangonzalezsuarez/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/sebagonsua" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </footer>
  );
}
