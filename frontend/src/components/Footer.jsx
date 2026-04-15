const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>
        &copy; {currentYear} TaskManger. All right reserved.
      </p>
    </footer>
  );
};

export default Footer;
