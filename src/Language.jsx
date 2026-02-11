import React from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
const Language = () => {
    let param=useParams();
    let loc=useLocation();
    let navigate=useNavigate();
  return (
    <>
        <h1>Language component is running</h1>
        <h2>language is {param.lname}</h2>
        <h2>{loc.pathname}</h2>
        {loc.pathname==="/lang/java"?<button onClick={()=>{
          navigate("/lang/react",{state:{'aaa':'bbb'}})
        }}>click me</button>:null}
    </>
  )
}
export default Language