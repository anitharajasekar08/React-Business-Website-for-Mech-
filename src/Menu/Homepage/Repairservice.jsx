import React from 'react'
import './Homepage.css';
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
import Repairservice1 from '../../Assets/Repairservice1.jpg'
import Repairservice2 from '../../Assets/Repairservice2.jpg'
import Repairservice3 from '../../Assets/Repairservice3.jpg'
import Button from '../../Component/Button';
import Commonheading from '../../Component/Commonheading';
export default function Repairservice() {
    return (
        <section className='repairsection'>
            <Container>
                <Row>
                    <Col md={12}>
                        <Commonheading heading="VECHICLE REPAIR SERVICES" />
                        <p>"We offer a full range of garage services to vehicle owners. <br />
                         Our professionals have the experience to handle a wide range of vehicle services."</p>
                    </Col>
                    <Row>
                        <div className='repairimg'>
                            <Col md={4}>
                            <img src={Repairservice1} alt="" />
                        </Col>
                        <Col md={4}>
                            <img src={Repairservice2} alt="" />
                        </Col>
                        <Col md={4}>
                            <img src={Repairservice3} alt="" />
                        </Col>
                        </div>
                    </Row>
                </Row>
                <br />
                <Button msg="View All Service" />
            </Container>
        </section>
    )
}
