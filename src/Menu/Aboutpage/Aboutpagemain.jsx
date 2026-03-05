import React from 'react'
import './Aboutpage.css'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import about from '../../Assets/Overview3.jpg'
import about2 from '../../Assets/Repairservice3.jpg'
import about3 from '../../Assets/Overview4.jpg'
export default function Aboutpagemain() {
    return (
        <section className='about-container'>
            <Container>
                <Row>
                    <Col md={6}>
                        <h4> Welcome to Your Trusted Garage</h4>
                        <div className='lineabout'></div> <br />
                        <p>
                            We offer a full range of vehicle services for car, SUV, and medium-sized truck owners. All of our work is performed by highly qualified mechanics who are dedicated to keeping your vehicle running safely and efficiently. No matter the problem, we have the expertise to get your car back on the road.
                            <br />
                            We handle everything from routine maintenance to complex repairs. Our goal is to ensure that your vehicle performs at its best before leaving our shop. Whether it’s a quick service or a major repair, you can trust us to get the job done right.
                        </p>
                        <div className='choose-continer'>
                            <h4>Why Choose Us</h4>
                            <div className='lineabout'></div>
                            <div className='service-container'>
                                <ul>
                                    <li> <span>Convenient Auto Repair & Maintenance –</span> We make taking care of your vehicle simple and stress-free.</li>
                                    <li> <span>Friendly, Professional Team –</span>Our staff is approachable, knowledgeable, and ready to help.</li>
                                    <li> <span>Expert Mechanics –</span>We have the skills and experience to handle a wide range of vehicle services.</li>
                                    <li> <span>Quality You Can Trust –</span>We get the job done right — the first time
                                    </li>
                                    <li> <span>Fast & Efficient Service –</span>Most repairs and maintenance are completed the same day.
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div>
                            <h4>Our Service</h4>
                            <div className='lineabout'></div>
                            <p className='para'>We provide comprehensive services for all types of vehicles, including:</p>
                            <ul>
                                <li>Oil changes and fluid checks</li>
                                <li>Brake repair and maintenance</li>
                                <li>Engine diagnostics and repair</li>
                                <li>Tire services and alignments</li>
                                <li>Transmission services</li>
                            </ul>
                        </div>

                    </Col>
                    <Col md={6}>
                        <img src={about} alt="" />
                        <Row>
                            <div className='about-sub-image'>
                                <Col md={6}>
                                    <img src={about2} alt="" />
                                </Col>
                                <Col md={6}>
                                    <img src={about3} alt="" />
                                </Col>
                            </div>
                        </Row>
                    </Col>

                </Row>
            </Container>
        </section>
    )
}
