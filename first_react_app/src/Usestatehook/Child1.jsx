import React from 'react'

const Child1 = (props) => {
  return (
    <div>
        <h2>Child 1</h2>
            <p>Name: {props.data.name}</p>
            <p>Age: {props.data.age}</p>
    </div>
  )
}

export default Child1
