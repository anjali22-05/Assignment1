// import React, { useState } from "react";
// import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
// function Login({ setPage }) {
//   const [data, setData] = useState({
//     email: "",
//     password: ""
//   });

//   const handleLogin = () => {
//     const storedUser = JSON.parse(localStorage.getItem("user"));

//     if (
//       storedUser &&
//       storedUser.email === data.email &&
//       storedUser.password === data.password
//     ) {
//       alert("Login Successful!");
//       setPage("home");
//     } else {
//       alert("Invalid Credentials");
//     }
//   };

//   return (
//     <div>
//       <h2>Login</h2>

//       <input
//         type="email"
//         placeholder="Enter Email"
//         onChange={(e) => setData({ ...data, email: e.target.value })}
//       />

//       <input
//         type="password"
//         placeholder="Enter Password"
//         onChange={(e) => setData({ ...data, password: e.target.value })}
//       />

//       <button onClick={handleLogin}>Login</button>

//       <p onClick={() => setPage("signup")}>
//         Don't have account? Signup
//       </p>
//     </div>
//   );
// }

// export default Login;
import  {useState} from "react";
import {useNavigate} from  "react-router-dom"
import { loginUser, validateUser } from "../utils/auth";
export default function Login(){
    const [form,setForm]=useState({email:"",password:""});
    const navigate=useNavigate();
    const handleLogin=()=>{
        const user=validateUser(form.email,form.password);
        if(!user){
            alert("Inalid credentials");
            return;
        }
        loginUser(user);
        navigate("/Welcome");
    };
    return(
        <div>
            <h2>
                Login
            </h2>
            <input placeholder="Email"
            onChange={(e)=>setForm({...form,email:e.target.value})}
            />
             <input type="Password"
             placeholder="Password"
            onChange={(e)=>setForm({...form,password:e.target.value})}
            />
            <button onClick={handleLogin}>Login</button>
            <p onClick={()=>navigate("/signup")}>Create Account</p>
        </div>
    );
}
