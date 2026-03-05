import React from 'react'
import AboutPage from '../Component/Breadcrumb'
import Servicepage from './Servicepage/Servicepage'

export default function Servicemenu() {
  return (
    <div>
      <AboutPage title="Service" subtitle="service" />
      <Servicepage />
    </div>
  )
}
