import React from 'react'
import './Homepage.css'
import Accordion from 'react-bootstrap/Accordion';
import Container from 'react-bootstrap/esm/Container'
import Row from 'react-bootstrap/esm/Row'
import Col from 'react-bootstrap/esm/Col'
export default function Popular() {
    return (
        <section className='popularsec'>
            <Container>
                <Row>
                    <Col md={6}>
                        <h3>Our Mission</h3>
                        <div className='linepopular'></div>
                        <p>
                            We offer a full range of garage services to vehicle owners in Tucson. Our professionals know how to handle a wide range of car services. Whether you drive a passenger car or medium sized truck or SUV, our mechanics strive to ensure that your vehicle will be performing at its best before leaving our car shop.
                        </p>

                    </Col>
                    <Col md={6}>
                    <h3>Popular questions</h3>
                    <div className='linepopular'></div>
                        <Accordion defaultActiveKey="0" flush className='py-3'>
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>Should I consider using synthetic motor oil?</Accordion.Header>
                                <Accordion.Body>
                                   Synthetic engine oils are produced through a synthesis process that takes very small molecules and assembles them into larger designer molecules with premium lubricating properties.
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="1">
                                <Accordion.Header>What parts should be replaced at what intervals?</Accordion.Header>
                                <Accordion.Body>
                                   Synthetic engine oils are produced through a synthesis process that takes very small molecules and assembles them into larger designer molecules with premium lubricating properties.
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="1">
                                <Accordion.Header>How do I keep track of routine maintenance?</Accordion.Header>
                                <Accordion.Body>
                                   Synthetic engine oils are produced through a synthesis process that takes very small molecules and assembles them into larger designer molecules with premium lubricating properties.
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}
