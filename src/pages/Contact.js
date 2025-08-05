import React from 'react';
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ContactUs = () => {
  return (
       <div className='App'>
       <Header />
      <Container className="py-5">
        <Row className="justify-content-center mb-4">
        <Col md={8} lg={6}>
          <h1 className="text-center fw-bold mb-3" style={{ color: '#0d6efd' }}>Get in Touch</h1>
          <p className="text-center text-muted">
            We'd love to hear from you! Fill out the form below and we'll get back to you shortly.
          </p>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col md={10} lg={8}>
          <Card className="p-4 shadow-sm border-0">
            <Form>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Your Name</Form.Label>
                <Form.Control type="text" placeholder="Enter your full name" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control type="email" placeholder="Enter your email" required />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formSubject">
                <Form.Label>Subject</Form.Label>
                <Form.Control type="text" placeholder="Subject of your message" />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Your Message</Form.Label>
                <Form.Control as="textarea" rows={5} placeholder="Type your message here..." required />
              </Form.Group>

              <div className="d-grid">
                <Button variant="primary" type="submit" size="lg">
                  Send Message
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </Container>
      <Footer />
    </div>
  );
};

export default ContactUs;
