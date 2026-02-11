import axios from 'axios'
import React, { useEffect, useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import { useNavigate, useParams } from 'react-router-dom';
import Card from './Card';
const Home = () => {
    let [uid,updateuid]=useState();
    let [data,updatedata]=useState([]);
    let pname='';
    let navigate=useNavigate();
    let [product,updateproduct]=useState({id:'',name:'',price:0,cat:'',cmp:''});
    useEffect(()=>{
        async function show()
        {
            let res=await axios.get('https://kigiv25151.pythonanywhere.com/product/');  
            updatedata(res.data);
        }   
        show();   
    })
  return (
    <>
    <div className='row'>
    {data.map((v,i)=>{
      return <div key={i} className='col-sm-3'>
        <Card id={v.id} name={v.name} price={v.price} cat={v.cat} cmp={v.cmp} user={pname.user} />
      </div>
    })}
    </div>
    </>
  )
}
export default Home