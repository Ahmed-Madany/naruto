import Container from "react-bootstrap/Container";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Button from "react-bootstrap/Button";
import "./Aboutus.css";

function Aboutus() {
  return (
    <>
    <div className="about-bg">
<Container className="about-section my-5">
        <Row className="align-items-center">
          <Col md={5}>
            <h1 className="about-title">🌀 About Naruto</h1>
            <div className="title-underline" aria-hidden="true" />
          </Col>
          <Col md={7}>
            <p className="about-text">
              Naruto Uzumaki is a ninja from the Hidden Leaf Village who dreams
              of becoming Hokage — the strongest leader of his people. His story
              is about courage, friendship, and never giving up no matter how
              tough life gets. Through pain, loss, and endless battles, Naruto
              learned one thing: True strength comes from never losing hope.
            </p>
            <button className="about-button">Read His Story</button>
          </Col>
        </Row>
      </Container>
    </div>
      
    </>
  );
}
export default Aboutus;

// import * as React from 'react';
// import Button from '@mui/material/Button';

// export default function ButtonUsage() {
//   return <Button variant="contained">Hello world</Button>;
// }
