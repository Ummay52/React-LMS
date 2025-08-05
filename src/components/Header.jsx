import React from 'react';
import './header.css';
import { Navbar, Nav, Container } from 'react-bootstrap';
import headerlogo from '../images/headerlogo.png';
import { Link } from 'react-router-dom';
 

const Header = () => {
  return (
    <Navbar expand="lg" className="header-navbar shadow-sm sticky-top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src={headerlogo}
            alt="LearnWithUmmay"
            width="40"
            height="40"
            className="d-inline-block align-top me-2 rounded"
          />
          <span className="brand-name">LearnWithUmmay</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/courses">Courses</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            <Nav.Link as={Link} to="/login" className="btn btn-primary text-white ms-3 px-4 rounded-pill">
              Login
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
