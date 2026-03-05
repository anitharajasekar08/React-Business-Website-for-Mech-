import React from 'react'
import AboutPage from '../Component/Breadcrumb'
import Contactpage from './Contactpage/Contactpage'
import Formsection from './Contactpage/Formsection'

export default function Contactmenu() {
  return (
    <div>
        <AboutPage title="Contact" subtitle="Contact"/>
        <Contactpage/>
        <Formsection/>
    </div>
  )
}
