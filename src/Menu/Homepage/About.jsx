import React from 'react'
import Carousel from 'react-bootstrap/Carousel';
import about from '../../Assets/Picture2.jpg';
import { FaPenFancy } from "react-icons/fa6";

export default function About() {
    return (
        <div className='about-container'>
            <Carousel>
                <Carousel.Item>
                    <div
                        className="about-bg"
                        style={{ backgroundImage: `url(${about})` }}
                    ></div>
                    <Carousel.Caption className='aboutcontent'>
                        <span className='abouticon'><FaPenFancy /></span>
                        <p>The team provided excellent service and clear communication throughout the repair process. They took the time to explain the issues and solutions, which gave me complete confidence. I would definitely return for future servicing.</p>
                        <h6>-Ramesh Kumar</h6>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                     <div
                        className="about-bg"
                        style={{ backgroundImage: `url(${about})` }}
                    ></div>
                    <Carousel.Caption className='aboutcontent'>
                        <span className='abouticon'><FaPenFancy /></span>
                        <p>This is a reliable and trustworthy mechanic shop. The staff was professional, the service was quick, and the quality of work was impressive. I highly recommend them to anyone looking for dependable vehicle maintenance.</p>
                        <h6>-Priya Sharma</h6>
                    </Carousel.Caption>
                </Carousel.Item>
                <Carousel.Item>
                     <div
                        className="about-bg"
                        style={{ backgroundImage: `url(${about})` }}
                    ></div>
                    <Carousel.Caption className='aboutcontent'>
                        <span className='abouticon'><FaPenFancy /></span>
                        <p>
                            I had a great experience with this service center. The mechanics were knowledgeable, honest, and completed the work on time. My vehicle runs much smoother now, and the pricing was fair with no hidden charges.
                        </p>
                        <h6>-Arun Patel</h6>
                    </Carousel.Caption>
                </Carousel.Item>
            </Carousel>

        </div>
    )
}
