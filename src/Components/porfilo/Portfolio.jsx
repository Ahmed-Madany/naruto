import Card from 'react-bootstrap/Card';
import "./Portfolios.css";

function Poroto({ name , bkg }) {
  return (
    <Card 
      className="poroto-card"
      style={{ width: '18rem', backgroundColor: bkg, margin: '20px', color: '#fff' }}
    >
      <Card.Body>
        <Card.Text className="text-center">
          {name}
        </Card.Text>
      </Card.Body>
    </Card>
  );
}

export default Poroto;
