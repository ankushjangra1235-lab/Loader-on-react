import React from 'react'
import Third from './Third'

const Second = ( {b} ) => {
  return (
    <div>
      <h1>Props Data</h1>
      <p>{b}</p>
      <Third c={b} />
    </div>
  )
}

export default Second
