import React from 'react'
import Slider from './Homepage/Slider'
import Feature from './Homepage/Feature'
import Service from './Homepage/Service'
import Repairservice from './Homepage/Repairservice'
import About from './Homepage/About'
import Overview from './Homepage/Overview'
import Picture from './Homepage/Picture'
import Popular from './Homepage/Popular'

export default function Homemenu() {
  return (
    <div>
        <Slider/>
        <Feature/>
        <Service/>
        <Repairservice/>
        <About/>
        <Overview/>
        <Picture/>
        <Popular/>
    </div>
  )
}
