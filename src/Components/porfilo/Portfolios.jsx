import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import "./Portfolios.css";
import Poroto from "./Portfolio.jsx";

function Portfolios() {
  return (
    <div className="portfolio-bg">
      <h1 className="text-center m-5">Naruto’s Journey</h1>
      <Container className="mb-5">
        <Row className="mb-4 justify-content-center">
          <Col><Poroto name="Shadow Clone Jutsu" bkg="#e74c3c" /></Col>
          <Col><Poroto name="Rasengan" bkg="#3498db" /></Col>
          <Col><Poroto name="Sage Mode" bkg="#27ae60" /></Col>
        </Row>

        <Row className="justify-content-center">
          <Col><Poroto name="Kurama’s Chakra" bkg="#f1c40f" /></Col>
          <Col><Poroto name="Six Paths Sage Mode" bkg="#e67e22" /></Col>
          <Col><Poroto name="Baryon Mode" bkg="#c0392b" /></Col>
        </Row>
      </Container>
    </div>
  );
}

export default Portfolios;
