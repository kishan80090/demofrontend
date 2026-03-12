import { useState } from "react";
import './Signup.css';
function Signup(){
    const [data,setData]=useState({
        name:"",
        email:"",
        password:""
    })
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setData(pre=>({...pre,[name]:value}));
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const responce=await fetch('http://localhost:5000/api/data',{
         method:'post',
         headers:{
            'Content-Type':'application/json',
         },
         body: JSON.stringify(data)
        })
    }
    return(
        <div>
            
<form onSubmit={handleSubmit} >
    <div className="in" >
        <h3>Signup</h3>
    <input type="text" name="name" value={data.name} onChange={handleChange} placeholder="Enter The Name" />
    <input type="text" name="email" value={data.email} onChange={handleChange} placeholder="Enter The Email" />
    <input type="text" name="password" value={data.password} onChange={handleChange} placeholder="Enter The Password" />
   <button>Click</button>
   </div>
</form>
        </div>
    )
}
export default Signup;