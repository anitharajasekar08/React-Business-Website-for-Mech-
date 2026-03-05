import React from 'react'
import './Servicepage.css';
import { Container, Row, Col } from 'react-bootstrap';
import { FaChevronRight } from 'react-icons/fa';
import service1 from '../../Assets/Overview4.jpg'
import service2 from '../../Assets/Overview1.jpg'
import service3 from '../../Assets/Picture2.jpg'
import service4 from '../../Assets/Repairservice1.jpg'
import service5 from '../../Assets/Repairservice3.jpg'
import service6 from '../../Assets/servicepage.jpg'

export default function Servicepage() {
    return (
        <Container fluid className="service-container">
            <div className='service-wrapper'>
                <Row className="g-0">
                <Col md={4}>
                    <div className="service-card">
                        <img src={service4} alt="" />
                        <div className="service-footer">
                            <span>ENGINE DIAGNOSTICS</span>
                            <FaChevronRight />
                        </div>
                    </div>
                </Col>

                <Col md={4}>
                    <div className="service-card">
                        <img src={service2} alt="" />
                        <div className="service-footer">
                            <span>LUBE, OIL AND FILTERS</span>
                            <FaChevronRight />
                        </div>
                    </div>
                </Col>

                <Col md={4}>
                    <div className="service-card">
                        <img src={service3} alt="" />
                        <div className="service-footer">
                            <span>BELTS AND HOSES</span>
                            <FaChevronRight />
                        </div>
                    </div>
                </Col>

                <Col md={4}>
                    <div className="service-card">
                        <img src={service1} alt="" />
                        <div className="service-footer">
                            <span>AIR CONDITIONING</span>
                            <FaChevronRight />
                        </div>
                    </div>
                </Col>

                <Col md={4}>
                    <div className="service-card">
                        <img src={service5} alt="" />
                        <div className="service-footer">
                            <span>BRAKE REPAIR</span>
                            <FaChevronRight />
                        </div>
                    </div>
                </Col>

                <Col md={4}>
                    <div className="service-card">
                        <img src={service6} alt="" />
                        <div className="service-footer">
                            <span>TIRE AND WHEEL SERVICE</span>
                            <FaChevronRight />
                        </div>
                    </div>
                </Col>
            </Row>
            </div>
        </Container>
    );
}
