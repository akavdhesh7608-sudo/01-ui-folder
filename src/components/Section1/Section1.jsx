import React from 'react'
import Narbar from './Narbar'
import Page1Content from './Page1Content'

const Section1 = (props) => {
  console.log();
  return (
    <div className='h-screen w-full '>
      <Narbar/>
      <Page1Content users={props.users} />
    </div>
  )
}

export default Section1
