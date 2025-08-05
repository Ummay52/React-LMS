// src/pages/Home.jsx
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ background: '#f8f9fa', paddingBottom: '50px' }}>
      {/* Hero Section */}
      <div style={{ background: '#007bff', color: 'white', padding: '100px 0' }}>
        <Container>
          <Row className="align-items-center">
            <Col md={6}>
              <h1>Welcome to Trendy LMS</h1>
              <p>Your ultimate destination to learn trending skills online.</p>
              <Link to="/courses">
                <Button variant="light" size="lg">Explore Courses</Button>
              </Link>
            </Col>
            <Col md={6}>
              <img
                src="https://via.placeholder.com/500x300"
                alt="LMS Illustration"
                className="img-fluid"
              />
            </Col>
          </Row>
        </Container>
      </div>

      {/* Features Section */}
      <Container className="text-center mt-5">
        <h2 className="mb-4">Why Choose Trendy LMS?</h2>
        <Row>
          <Col md={4} className="mb-4">
            <i className="bi bi-laptop-fill" style={{ fontSize: '2rem', color: '#007bff' }}></i>
            <h5 className="mt-2">Interactive Learning</h5>
            <p>Enjoy engaging content, quizzes, and hands-on projects.</p>
          </Col>
          <Col md={4} className="mb-4">
            <i className="bi bi-clock-fill" style={{ fontSize: '2rem', color: '#007bff' }}></i>
            <h5 className="mt-2">Flexible Schedule</h5>
            <p>Learn at your own pace, anytime, anywhere.</p>
          </Col>
          <Col md={4} className="mb-4">
            <i className="bi bi-award-fill" style={{ fontSize: '2rem', color: '#007bff' }}></i>
            <h5 className="mt-2">Certification</h5>
            <p>Get certified after completion to boost your resume.</p>
          </Col>
        </Row>
      </Container>

      {/* CTA Section */}
      <div className="text-center mt-5">
        <h3>Start Learning Today!</h3>
        <p>Join thousands of learners and level up your skills.</p>
        <Link to="/register">
          <Button variant="primary" size="lg">Get Started</Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;
