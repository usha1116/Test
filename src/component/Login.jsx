import React, { useState } from 'react'
import img from '../assets/fc8a8b81642c3b5118f733288e29eb7adb88fff0.jpg'
import { useNavigate } from 'react-router-dom';

const Login = () => {
const [ email , setEmail ] = useState('');
const [password , setPassword ] = useState('');

const navigate = useNavigate()

const handleSubmit = (e) =>{
    e.preventDefault()
    if (email === 'test@gmail.com' && password ==='test'){
        alert("login")
        console.log("logged in" ,)
        navigate('/blog')
    }else{
        alert("try again")
    }
    console.log(email)
}
  return (
    <div className='loginContainer'>
        <img src= {img} className='loginImage' />
      <form className='loginEmail' onSubmit={ handleSubmit}>
    <label className='loginlabel' >Login</label>
  <div class="form-group" >
    <label>Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"  value={email} onChange={(e) => setEmail(e.target.value)} />
  </div>
  <div class="form-group">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1" value={password} onChange={(e) => setPassword(e.target.value)} />
  </div>
  <div class="form-group form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1" />
  </div>
  <button type="submit" class="btn btn-primary">Login</button>

<p>Don't have an account ? 

    <a href='sign-in'>Sign up</a>
</p>

</form>
    </div>
  )
}

export default Login
