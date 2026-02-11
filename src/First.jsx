import React, { use, useContext } from 'react'
import { Fname,Lname } from './App'
const First = () => {
  let fname=useContext(Fname);
  let lname=use(Lname);
  return (
    <>
    <h1>First component is running</h1>
    <h2>welcome {fname} {lname}</h2>
    </>
  )
}
export default First