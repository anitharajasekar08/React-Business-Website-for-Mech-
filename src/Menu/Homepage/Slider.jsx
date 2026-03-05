import React from 'react'
import './Homepage.css'
import Carousel from 'react-bootstrap/Carousel';
import carousel1 from '../../Assets/Carousel1.jpg'
import carousel2 from '../../Assets/Carousel2.jpg'
import carousel3 from '../../Assets/Carousel3.jpg'
export default function Slider() {
    return (
        <div>
            <section className='carouselsection'>
                <Carousel>
                    <Carousel.Item>
                        <img src={carousel1} alt="" />
                        <Carousel.Caption className='left-caption'>
                            <div>
                                <h3>24/7 Emergency Mechanic Service</h3>
                                <p>Stuck on the road? Our mechanics are available in real time to get you back driving fast and safely.</p>
                            </div>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src={carousel2} alt="" />
                        <Carousel.Caption>
                            <h3>Real-Time Car Diagnostics</h3>
                            <p>Advanced diagnostic tools to detect issues instantly and fix them on the spot with expert precision.</p>
                        </Carousel.Caption>
                    </Carousel.Item>
                    <Carousel.Item>
                        <img src={carousel3} alt="" />
                        <Carousel.Caption>
                            <h3>Fast • Reliable • Affordable</h3>
                            <p>
                                Certified local mechanics delivering honest pricing, quick service, and guaranteed satisfaction.
                            </p>
                        </Carousel.Caption>
                    </Carousel.Item>
                </Carousel>
            </section>
        </div>
    )
}
