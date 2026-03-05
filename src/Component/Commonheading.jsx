import React from 'react'
import './Common.css'
export default function Commonheading({heading}) {
  return (
    <div className='heading'>
        <h2>{heading}</h2>
        <div className='line'></div>
    </div>
  )
}
