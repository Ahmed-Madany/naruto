import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import styles from "./Footer.module.css"; // ✅ استخدام module.css

function Footer() {
  return (
    <footer className={`text-white py-5 mt-5 ${styles.footerBg}`}>
      <Container>
        <Row>
          <Col md={4} className="mb-4">
            <h5 className={styles.footerTitle}>About Naruto’s World</h5>
            <p className={styles.footerText}>
              This site celebrates Naruto Uzumaki’s journey — from a lonely ninja to the strongest Hokage.
              Believe it, and never give up on your dreams!
            </p>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className={styles.footerTitle}>Quick Links</h5>
            <ul className={styles.footerLinks}>
              <li><a href="#">Home</a></li>
              <li><a href="#">Characters</a></li>
              <li><a href="#">Episodes</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className={styles.footerTitle}>Follow Us</h5>
            <ul className={styles.socialIcons}>
              <li><a href="#" className={styles.facebook}><i className="bi bi-facebook"></i></a></li>
              <li><a href="#" className={styles.twitter}><i className="bi bi-twitter"></i></a></li>
              <li><a href="#" className={styles.instagram}><i className="bi bi-instagram"></i></a></li>
              <li><a href="#" className={styles.youtube}><i className="bi bi-youtube"></i></a></li>
            </ul>
          </Col>
        </Row>

        <hr className={styles.footerLine} />

        <Row>
          <Col md={12} className="text-center">
            <p className={styles.footerCopy}>
              © 2025 Naruto Universe. Designed with ❤️ by Ahmed.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
