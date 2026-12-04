import React, { use, useState } from 'react'
const Counter = () => {
    const[count,setcount]=useState(0);
  return (
    <div>
      <h2><u>USE STATE HOOK</u></h2>
      <p>Sytax: const[count,setcount]=useState(initial)</p>
      <p>Used to store,manage & update the value inside the components</p>

      <button onClick={()=>setcount(count-1)}>Increme</button>
      <p>Show the incremented value {count}</p>
      
    </div>
  )
}

// function
// class
// asaycl
// array find biggerest and lowest number

export default Counter