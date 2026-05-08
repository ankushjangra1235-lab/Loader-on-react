import React from 'react'
import Second from './Second'

const First = ( {data} ) => {
  return (
    <div>
      <h1>Props Data</h1>
      <p>{data}</p>
      <Second b={data} />
    </div>
  )
}

export default First
