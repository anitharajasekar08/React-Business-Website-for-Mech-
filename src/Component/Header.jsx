import React from 'react'
import './Common.css'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { GiLightningSpanner } from "react-icons/gi";
import { NavLink } from 'react-router-dom';
export default function Header() {
  return (
    <header>
         <Navbar expand="lg" className="custom-navbar">
                <Container>
                    <Navbar.Brand as ={NavLink} to="/"className='brand-name'> <strong><GiLightningSpanner className="logo-icon" /></strong>STAR<span>Auto Mobiles</span></Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <div className='navbar'>
                        <Navbar.Collapse id="basic-navbar-nav">
                            <Nav className="me-auto nav-links">
                                <Nav.Link  as={NavLink} to="/">Home</Nav.Link>
                                <Nav.Link as ={NavLink} to="/about">About</Nav.Link>
                                <Nav.Link as={NavLink} to="/service">Service</Nav.Link>
                                <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
                            </Nav>
                        </Navbar.Collapse>
                    </div>
                </Container>
            </Navbar>
    </header>
  )
}
