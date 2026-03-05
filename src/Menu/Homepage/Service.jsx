import React from 'react'
import './Homepage.css';
import Container from 'react-bootstrap/esm/Container';
import Row from 'react-bootstrap/esm/Row';
import Col from 'react-bootstrap/esm/Col';
import ser from '../../Assets/Service.webp';
import { TiTick } from "react-icons/ti";
import Commonheading from '../../Component/Commonheading';
import Button from '../../Component/Button';
export default function Service() {
    return (
        <section className='servicesec'>
            <Container fluid className='px-0'>
                <Row className='g-0'>
                    <Col md={6} className='p-0'>
                        <img src={ser} alt="" />
                    </Col>
                    <Col md={6} className='px-4'>
                        <div className='sectionrightpart'>
                            <h2>VEHICLES SERVICED</h2>
                            <div className='lineservice'></div>
                            <p>We provide top notch maintenance service for all types of vehicles.
                                We are certified to service and repair the following makes:</p>
                            <Row>
                                <Col md={2}>
                                </Col>
                                <Col md={4}>
                                <ul>
                                    <li><TiTick />General Motors</li>
                                    <li><TiTick />Lexus</li>
                                    <li><TiTick />Mercury</li>
                                    <li><TiTick />Renault</li>
                                    <li><TiTick />Plymouth</li>
                                    <li><TiTick />Pontiac</li>
                                </ul>

                                </Col>
                                <Col md={4}>
                                <ul>
                                    <li><TiTick />Porsche</li>
                                    <li><TiTick />Rover</li>
                                    <li><TiTick />Mazda</li>
                                    <li><TiTick />Renault</li>
                                    <li><TiTick />Saab</li>
                                    <li><TiTick />Land Rover</li>
                                </ul>

                                </Col>
                                <Col md={2}>
                                </Col>
                            </Row>
                            <Button msg="View Full List"/>
                        </div>
                    </Col>
                </Row>

            </Container>
        </section>
    )
}
