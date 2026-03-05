import React from 'react'
import './Homepage.css';
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col';
import { FaCar } from "react-icons/fa";
import { FaCarBattery } from "react-icons/fa";
import { MdOutlineSensors } from "react-icons/md";
import { SiCoronaengine } from "react-icons/si";
import Commonheading from '../../Component/Commonheading';

export default function Overview() {
    return (
        <section className='overviewsec'>
            <Container>
                <Row>
                    <Col md={12}>
                        <Commonheading heading="Company Overview"/>
                        <p>"We can help you with everything from an oil change to an engine change.
                            We can handle any problem on Vehicle"</p>

                    </Col>
                    <Row>
                        <Col md={6}>
                            <div className='feature-box'>
                                <h4>FREE OIL CHANGE</h4>
                                <Row>
                                    <Col md={2}>
                                    <span><FaCar /></span>
                                </Col>
                                <Col md={10}>
                                    <p>We offer a free oil exchange service to help keep your engine clean and running efficiently. Regular oil changes improve performance and extend engine life.</p>
                                </Col>
                                </Row>
                            </div>
                        </Col>
                        <Col md={6}>
                            <div className='feature-box'>
                                <h4>ENGINE DIAGNOSTICS</h4>
                                <Row>
                                    <Col md={2}>
                                    <span><SiCoronaengine /></span>
                                </Col>
                                <Col md={10}>
                                    <p>Our advanced engine diagnostics quickly detect issues, allowing accurate and efficient repairs with modern tools.</p>
                                </Col>
                                </Row>
                            </div>
                        </Col>
                        
                    </Row>
                    <Row>
                        <Col md={6}>
                            <div className='feature-box'>
                                <h4>PARKING SENSORS CALIBRATION</h4>
                                <Row>
                                    <Col md={2}>
                                    <span><MdOutlineSensors /></span>
                                </Col>
                                <Col md={10}>
                                    <p>We calibrate parking sensors to ensure proper operation for safe, smooth, and stress-free parking.</p>
                                </Col>
                                </Row>
                            </div>
                        </Col>
                        <Col md={6}>
                            <div className='feature-box'>
                                <h4>CAR BATTERY REPAIRS</h4>
                                <Row>
                                    <Col md={2}>
                                    <span><FaCarBattery /></span>
                                </Col>
                                <Col md={10}>
                                    <p>We provide complete battery inspection and repair services to ensure reliable vehicle starting and electrical power.</p>
                                </Col>
                                </Row>
                            </div>
                        </Col>
                        
                    </Row>
                </Row>
            </Container>
        </section>
    )
}
