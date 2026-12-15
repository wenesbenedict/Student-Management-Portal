function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white text-center py-3">
      <div className="container">
        <small>&copy; {year} Student Management System. All Rights Reserved.</small>
        <nav className="mt-2" aria-label="Legal">
          <a className="link-light me-3" href="#">Privacy Policy</a>
          <a className="link-light" href="#">Terms</a>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
