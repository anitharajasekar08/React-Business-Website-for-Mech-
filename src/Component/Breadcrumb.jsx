import React from 'react';
import './Common.css';
import Breadcrumb from 'react-bootstrap/Breadcrumb';

export default function AboutPage({title,subtitle}) {
    return (
        <div className="about-header">
            <h1 className="page-title">{title}</h1>
            <div className="breadcrumb-section">
                <p className="breadcrumb-label">You are here:</p>
                <Breadcrumb>
                    <Breadcrumb.Item href="#">Home</Breadcrumb.Item>
                    <Breadcrumb.Item active>{subtitle}</Breadcrumb.Item>
                </Breadcrumb>
            </div>
        </div>
    );
}
