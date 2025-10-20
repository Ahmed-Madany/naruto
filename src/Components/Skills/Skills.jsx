import Container from 'react-bootstrap/Container';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import "./Skills.css";
import Skill from './Skill';

function Skills() {
  return (
    <div className="skill-bg">
      <h2 className="text-center">Skills</h2>
      <p className="text-center skill-intro">
        Naruto Uzumaki’s path was never easy. <br />
        Through pain, hard training, and countless battles, he unlocked powerful
        skills that made him one of the greatest ninjas in history. <br />
        These are the abilities that define his journey — the true strength of
        the Seventh Hokage.
      </p>

      <Container>
        <Row>
      
          <Col className="skill-names">
            <h4>Shadow Clone Jutsu</h4>
            <h4>Rasengan & Variants</h4>
            <h4>Sage Mode</h4>
            <h4>Kurama’s Chakra</h4>
            <h4>Tailed Beast Mode</h4>
            <h4>Six Paths Sage Mode</h4>
            <h4>Baryon Mode</h4>
          </Col>


          <Col className="skill-bars">
            <Skill name="Shadow Clone Jutsu" prog="100%" />
            <Skill name="Rasengan & Variants" prog="95%" />
            <Skill name="Sage Mode" prog="85%" />
            <Skill name="Kurama’s Chakra" prog="70%" />
            <Skill name="Tailed Beast Mode" prog="50%" />
            <Skill name="Six Paths Sage Mode" prog="92%" />
            <Skill name="Baryon Mode" prog="99%" />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Skills;
