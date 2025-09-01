import React, { useContext, useState } from 'react'
import Authlayout from '../../components/layouts/Authlayout'
import {Link, useNavigate} from "react-router-dom"
import Input from '../../components/inputs/input'
import { validateEmail } from '../../Utils/helper'
import axiosInstance from '../../Utils/axiosinstance'
import { API_PATHS } from '../../Utils/apiPaths'
import { UserContext } from '../../context/userContext'

const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState(null)

  const {updateUser} = useContext(UserContext);


  //handle login form submit
  const handleLogin = async (e) => {
    e.preventDefault();

    if(!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if(!password){
      setError("Please enter an valid password")
      return;
    }

    setError("");

    //login api call

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, {
        email,
        password,
      });
      const  {token, user} = response.data;

      if(token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if(error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again later");
      }
    }
  }

  const navigate =  useNavigate();
  return (
    <Authlayout>
      <div className='lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Welcome Back</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>Please enter your details to log in</p>

        <form onSubmit={handleLogin}>
          <Input
          value={email}
          onChange={({target}) => setEmail(target.value)}
          label = "Email address"
          type='text'
          placeholder='john@gmail.com'/>
          
          <Input
          value={password}
          onChange={({target}) => setPassword(target.value)}
          label = "Password"
          type='password'
          placeholder='Min 8 character long'/>

          {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}

          <button type='submit' className='btn-primary'>
            LOGIN
          </button>

          <p className='text-[13px] text-slate-800 mt-3'>
            Don't have an account ? {""}
            <Link className='font-medium text-primary underline' to="/signUp">
            SignUp
            </Link>
          </p>
        </form>
      </div>
    </Authlayout>
  )
}

export default Login