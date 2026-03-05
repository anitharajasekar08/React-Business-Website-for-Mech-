import React from 'react'
import './Homepage.css'
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import Pic1 from '../../Assets/Picture.jpg'
import Pic2 from '../../Assets/Picture2.jpg'
import Pic3 from '../../Assets/Overview1.jpg'
import Pic4 from '../../Assets/Overview2.jpg'
export default function Picture() {
    return (
        <Container fluid className='px-0'>
            <div className='picsection'>
                <Row className='g-0'>
                <Col md={3} className='p-0'>
                    <div className="image-container">
                        <img src={Pic1} alt="" />
                        <p className="hover-text">OUR FACILITY</p>
                    </div>
            </Col>
            <Col md={3} className='p-0'>
                <div className="image-container">
                    <img src={Pic2} alt="" />
                    <p className="hover-text">TIER CHANGE</p>
                </div>
            </Col>
            <Col md={3} className='p-0'>
                <div className="image-container">
                    <img src={Pic3} alt="" />
                    <p className="hover-text">OIL CHANGE</p>
                </div>
            </Col>
            <Col md={3} className='p-0'>
                <div className="image-container">
                    <img src={Pic4} alt="" />
                    <p className="hover-text">BRAKES REPAIR</p>
                </div>
            </Col>
        </Row>
            </div>
        </Container >
    )
}