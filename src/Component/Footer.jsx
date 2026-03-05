import React from 'react'
import './Common.css';
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import { FaMap } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { GiTowTruck } from "react-icons/gi";
import { FaFacebook } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { FaPinterest } from "react-icons/fa6";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaTruckArrowRight } from "react-icons/fa6";
export default function Footer() {
    return (
        <footer>
            <section className='footersection'>
                <Container>
                    <Row>
                        <Col md={4}>
                            <Row>
                                <Col md={1}>
                                    <div className='footericon'>
                                        <FaMap />
                                    </div>
                                </Col>
                                <Col md={11}>
                                    <div className='footercontent'>
                                        Krishnan Kovil Road,
                                        <br />Watrap-626 132
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col md={4}>
                            <Row>
                                <Col md={1}>
                                    <div className='footericon'>
                                        <FaPhone />
                                    </div>
                                </Col>
                                <Col md={11}>
                                    <div className='footercontent'>
                                        +91 94439622862
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col md={4}>
                            <Row>
                                <Col md={1}>
                                    <div className='footericon'>
                                        <FaTruckArrowRight />
                                    </div>
                                </Col>
                                <Col md={11}>
                                    <div className='footercontent'>
                                        24/7 Roadside Assistance
                                        <br />+91 9443962286
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                    <hr />
                    <section>
                        <Row>
                            <Col md={4}>
                                <div className='footerabout'>
                                    <h3>About Us</h3>
                                    <h5>Krishnan Kovil Road,
                                        <br />Watrap,626-132
                                    </h5>
                                    <h6>Mobile:+91 9443962286</h6>
                                    <h6>E-mail:anitharajasekar083@gmail.com</h6>
                                </div>
                                <div className='footericon'>
                                    <FaFacebook />
                                    <FaSquareXTwitter />
                                    <FaPinterest />
                                    <IoLogoLinkedin />
                                </div>

                            </Col>
                            <Col md={4}>
                                <div className='ourservice'>
                                    <h3>Our Service</h3>
                                    <ul>
                                        <li>Engine Diagnostics</li>
                                        <li>Lube, Oil and Filters</li>
                                        <li>Belts and Hoses</li>
                                        <li>Air Conditioning</li>
                                        <li>Brake Repair</li>
                                        <li>Tire and Wheel Services</li>
                                        <li>Other Car Services</li>
                                    </ul>
                                </div>

                            </Col>
                            <Col md={4}>
                                <div className='workinghours'>
                                    <h3>Hours</h3>
                                    <h6>Monday: 7.30-9.00</h6>
                                    <h6>Tuesday: 7.30-9.00</h6>
                                    <h6>Wednesday: 7.30-9.00</h6>
                                    <h6>Thursday-9.00</h6>
                                    <h6>Friday: 7.30-9.00</h6>
                                    <h6>Saturday: 7.30-9.00</h6>
                                    <h6>Sunday: Closed</h6>
                                </div>

                            </Col>
                        </Row>
                    </section>
                </Container>
            </section>
        </footer>
    )
}



