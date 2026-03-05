import React from 'react';
import './Contactpage.css';
import { Container, Row, Col } from 'react-bootstrap';
import { FaMap } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { FaTruckArrowRight } from "react-icons/fa6";
export default function Contactpage() {
    return (
        <Container fluid className="p-0">
            <Row className='g-0'>
                <Col md={12}>
                    <div className="googlemap">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3933.6212258506084!2d77.64176867478844!3d9.627844790459353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06df5134df579d%3A0xa80445fb5629b561!2sStar%20Autogarage!5e0!3m2!1sen!2sin!4v1766317976347!5m2!1sen!2sin"
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </div>
                </Col>
            </Row>
        </Container>
    );
}

