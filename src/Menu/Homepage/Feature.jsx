import React from 'react'
import './Homepage.css'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import Container from 'react-bootstrap/esm/Container';
import { BsPersonRaisedHand } from "react-icons/bs";
import { VscTools } from "react-icons/vsc";
import { LiaTruckPickupSolid } from "react-icons/lia";
import Commonheading from '../../Component/Commonheading';
import Button from '../../Component/Button';
export default function Feature() {
    return (
        <section className='featuresec'>
           <Container>
            <Row>
                <Col>
                <Commonheading heading ="WHY CHOOSE US?"/>
                  <p>"At Star Automobiles, we provide reliable vehicle repair and maintenance services. Our skilled mechanics work with care and precision to ensure smooth, safe, and dependable performance."</p>
                </Col>
            </Row>
            
             <Row>
                <Col md={4}>
                    <span><BsPersonRaisedHand /></span>
                    <h5>EVERY JOB IS PERSONAL</h5>
                    <div className='featureline'></div>
                    <p>If you want the quality you would expect from the dealership, but with a more personal and friendly atmosphere, you have found it.</p>
                </Col>
                <Col md={4}>
                <span><VscTools /></span>
                    <h5>BEST MATERIAL</h5>
                    <div className='featureline'></div>
                    <p>We have invested in all the latest specialist tools and diagnostic software that is specifically tailored for the software in your vehicle.</p>
                </Col>
                <Col md={4}>
                <span><LiaTruckPickupSolid /></span>
                    <h5>PROFESSIONAL STANDARDS</h5>
                    <div className='featureline'></div>
                    <p>Our auto repair shop is capable of servicing a variety of models. We only do the work that is needed to fix your problem.</p>
                </Col>
                <Button msg="Read More"/>

            </Row>
           </Container>
           
        </section>
    )
}
