import React from 'react'
import AboutPage from '../Component/Breadcrumb'
import Aboutpagemain from './Aboutpage/Aboutpagemain'
import Reviewsection from './Aboutpage/Review'
import About from './Homepage/About'
import Overview from './Homepage/Overview'

export default function Aboutmenu() {
  return (
    <div>
        <AboutPage title="About Us" subtitle="About"/>
        <Aboutpagemain/>
        <Reviewsection/>
        <About/>
        <Overview/>

    </div>
  )
}
