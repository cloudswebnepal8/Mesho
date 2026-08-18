import React from 'react'
import "./Signin.scss"

const Signin = () => {
  return (
    <div className='signin'>
        <div className="signin-container">
            <form className='signin-form'>
              <div className='form-header'>
                <h1>Welcome Back</h1>
                <p>Sign in to your account</p>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                id='email'
                name='email'
                type='email'
                placeholder='Enter your email'
                ></input>  
            </div>
             <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                id='email'
                name='email'
                type='email'
                placeholder='Enter your email'
                ></input>  
            </div>
            <button>Sign in</button>
            <div className="form-footer">
              <p>New User?</p>
              <span>Sign up</span>
            </div>
            </form>
        </div>
    </div>
  )
}
export default Signin
