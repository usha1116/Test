import React from 'react'

const Signup = () => {
  return (
    <div>
      <form className='loginEmail' >
    <label className='loginlabel' >Sign Up </label>
  <div class="form-group" >
    <label>Email address</label>
    <input type="email" class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"   />
  </div>
  <div class="form-group">
    <label for="exampleInputPassword1">Password</label>
    <input type="password" class="form-control" id="exampleInputPassword1"  />
  </div>
  <div class="form-group form-check">
    <input type="checkbox" class="form-check-input" id="exampleCheck1" />
  </div>
  <button type="submit" class="btn btn-primary">Sign Up</button>

<p>Don't have an account ? 

    <a href='sign-in'>Sign up</a>
</p>

</form>
    </div>
  )
}

export default Signup
