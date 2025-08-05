import React from "react";
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/card.css';
 import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
// Importing images for the cards
import htmlimg from "../images/html.jpg";
import cssimg from "../images/css.jpg";
import jsimg from "../images/js.png";
import phpimg from "..//images/php.png";
import bootstrapimg from "../images/bootstrap.png";
import reactimg from "../images/react.png";  
import sqlimg from "../images/sql.png";  
import jqueryimg from "../images/jquery.png";

function Courses() {
  return (
    <div className="App">
      <Header />
      {/* main container */}
      <Container fluid>
        {/* 1st sub container */}
        <Container>
          <Row>
            <Col className="text-center mt-5 col-12 text-blue">
              <h1>Welcome to Our Courses</h1>
            </Col>
          </Row>
        </Container>
        {/* 2nd sub container */}
        <Container className="mt-5">
          <Row className="g-5 bg-light p-4">
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">
              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={htmlimg} className="card-img" />
                <Card.Body>
                  <Card.Title>HTML</Card.Title>
                  <Card.Text>
                   Learn the foundation of web development with HTML. Understand structure, tags, and best practices to build clean and semantic websites.

                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/html/">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">
              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={cssimg} className="card-img" />
                <Card.Body>
                  <Card.Title>CSS</Card.Title>
                  <Card.Text>
                   Master the art of styling websites using CSS. Explore layouts, animations, Flexbox, and responsive design techniques for modern UI.

                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/css/">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">

              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={jsimg} className="card-img" />
                <Card.Body>
                  <Card.Title>JAVASCRIPT</Card.Title>
                  <Card.Text>
                   Gain in-depth knowledge of JavaScript fundamentals and DOM manipulation to make your websites interactive and dynamic.

                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/js/">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">

              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={phpimg} className="card-img" />
                <Card.Body>
                  <Card.Title>PHP</Card.Title>
                  <Card.Text>
                   Understand the basics of server-side programming with PHP. Create dynamic pages and connect your website to databases.

                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/php/" className="btn">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            
          </Row>
        </Container>
        {/* 3rd sub container */}

        <Container className="">
          <Row className="g-5 bg-light p-4">
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">
              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={bootstrapimg} className="card-img" />
                <Card.Body>
                  <Card.Title>BOOTSTRAP</Card.Title>
                  <Card.Text>
                    Learn how to use Bootstrap to create responsive and mobile-first websites. Explore components, grid systems, and utilities for rapid development.

                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/bootstrap/">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">
              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={jqueryimg} className="card-img" />
                <Card.Body>
                  <Card.Title>JQUERY</Card.Title>
                  <Card.Text>
                    Discover how to simplify JavaScript programming with jQuery. Learn about DOM manipulation, event handling, and AJAX for dynamic content.
                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/jquery/">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">

              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={reactimg} className="card-img" />
                <Card.Body>
                  <Card.Title>React</Card.Title>
                  <Card.Text>
                    Dive into React, a powerful JavaScript library for building user interfaces. Learn about components, state management, and hooks to create dynamic web applications.
                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/react/">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col lg={3} md={6} sm={12} className=" d-flex text-center bg-dark text-white p-4">

              <Card className="h:100" style={{ width: "18rem" }}>
                <Card.Img variant="top" src={sqlimg} className="card-img" />
                <Card.Body>
                  <Card.Title>SQL</Card.Title>
                  <Card.Text>
                    Learn the basics of SQL to manage and manipulate databases. Understand queries, joins, and data retrieval techniques for effective data management.
                  </Card.Text>
                  <Button variant="primary" href="https://www.w3schools.com/sql/" className="btn">Learn More</Button>
                </Card.Body>
              </Card>
            </Col>
            
          </Row>
        </Container>
      </Container>

      <Footer />
    </div>
  );
}

export default Courses;

