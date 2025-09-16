import React from 'react';
import { Container, Card, CardBody, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import all components
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

// Personalization variable - change this to your name or leave empty
const firstName = "Maryem"; // You can change this to your name or leave it empty

function App() {
  const greeting = firstName ? `Hello, ${firstName}!` : "Hello, there!";

  return (
    <div className="App">
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col lg={8} md={10}>
            {/* Product Card */}
            <Card className="product-card shadow-lg border-0 mb-4">
              <CardBody className="p-4">
                <Row>
                  <Col md={6} className="mb-3 mb-md-0">
                    <Image />
                  </Col>
                  <Col md={6}>
                    <Name />
                    <Price />
                    <Description />
                  </Col>
                </Row>
              </CardBody>
            </Card>

            {/* Personalized Greeting */}
            <div className="greeting-section text-center">
              <h3 className="greeting-text mb-3">
                {greeting}
              </h3>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;