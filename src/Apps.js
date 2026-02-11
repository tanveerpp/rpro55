import React, { useEffect, useState } from 'react'
import { getDocs, collection,addDoc,deleteDoc,doc,updateDoc } from "firebase/firestore"; 
import { db } from './firestore';
const Apps = () => {
  let [data,updatedata]=useState([]);
  useEffect(()=>{
    async function show()
    {
         const t = await getDocs(collection(db, "emp"))
         const res = []
    t.forEach(todo => {
        res.push({ 
            ...todo.data(),
            id: todo.id
        })
    })  
    updatedata(res)  
    }
    show()
  })
  return (
    <>
    <h1>App Component is running</h1>
    {data.map((v,i)=>{
      return <div key={i}>{v.id} {v.name} {v.address}</div>
    })}
    <button onClick={async()=>{
      let data={name:'ajay',address:'indore'}
      let res=await addDoc(collection(db,'emp'),data);
      console.log(res)
    }}>Add Emp</button>
    <button onClick={async()=>{
      let res=await deleteDoc(doc(db,'emp','AmwuJKl2GOX1QGvE1xwf'));
      console.log(res);
    }}>delete</button>
    <button onClick={async()=>{
      let res=await updateDoc(doc(db,'emp','ZvMqT38F3sa3ybaa5JTN'),
      {id:'','name':'jay','address':'ujjain'})
      console.log(res)
    }}>update</button>
    </>
  )
}
export default Apps