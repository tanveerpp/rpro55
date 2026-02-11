import axios from 'axios'
import React, { useEffect, useState } from 'react'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import { useNavigate } from 'react-router-dom';
const Api = () => {
    let [uid,updateuid]=useState();
    let [data,updatedata]=useState([]);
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
    function change(e)
    {
        updateproduct({...product,[e.target.name]:e.target.value})
    }
  return (
    <>
        <h1>Api Component is running</h1>
        <button className='btn btn-warning' onClick={()=>{
            navigate("/")
        }}>Logout</button>
        <table className='table table-bordered table-primary table-hover text-center'>
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Company</th>
                </tr>
            </thead>
            <tbody>
                {data.map((v,i)=>{
                    return <tr key={i} >
                        {v.id+''===uid+''?<td className='bg-danger'>{v.id}</td>:<td>{v.id}</td>}
                        <td>{v.name}</td>
                        <td>{v.price}</td>
                        <td>{v.cat}</td>
                        <td>{v.cmp}</td>
                        <td><button className='btn btn-danger' onClick={async()=>{
                            let res=await axios.delete(`https://kigiv25151.pythonanywhere.com/
                                product/${v.id}/`)
                            if(res.status===204)
                                alert('deleted sucessfully')
                        }}>Delete</button></td>
                        <td>
                            <button className='btn btn-warning' onClick={()=>{
                                updateproduct(v);
                            }}>Update</button>
                        </td>
                    </tr>
                })}
            </tbody>
        </table>
        <form onSubmit={(e)=>{
            e.preventDefault();
            if(product.id==='')
            {
                async function addPro()
            {
                let res=await axios.post('https://kigiv25151.pythonanywhere.com/product/',product);
                if(res.status===201)
                    alert('product added sucessfully')
            }
            addPro();
            }
            else
            {
            async function updatePro()
            {
                let res=await axios.put(`https://kigiv25151.pythonanywhere.com/product/
                    ${product.id}/`,product);
                if(res.status===200)
                    alert('product updated sucessfully')
                updateproduct({id:'',name:'',price:0,cat:'',cmp:''})
            }
            updatePro();
            }
        }}>
            Id<input type='number' name="uid" value={uid} onChange={(e)=>{
                updateuid(e.target.value);
            }} /><br/>
            Name<input type="text" name="name" value={product.name} onChange={change} /><br/>
            Price<input type="number" name="price" value={product.price} onChange={change} /><br/>
            Category<input type="text" name="cat" value={product.cat} onChange={change} /><br/>
            Company<input type="text" name="cmp" value={product.cmp} onChange={change} /><br/>
            {product.id===''?<button className='btn btn-primary'>Add Product</button>:<button className='btn btn-primary'>Update Product</button>}
        </form>
    </>
  )
}

export default Api