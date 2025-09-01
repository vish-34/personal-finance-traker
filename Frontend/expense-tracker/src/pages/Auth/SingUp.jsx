import React, { useContext, useState } from 'react'
import Authlayout from '../../components/layouts/Authlayout'
import { Link, useNavigate } from "react-router-dom"
import Input from '../../components/inputs/input'
import { validateEmail } from '../../Utils/helper'
import ProfilePhotoselector from '../../components/Inputs/ProfilePhotoselector'
import axiosInstance from '../../Utils/axiosinstance'
import { API_PATHS } from '../../Utils/apiPaths'
import { UserContext } from '../../context/userContext'
import uploadimage from '../../Utils/uploadImage'

const SingUp = () => {

  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const { updateUser } = useContext(UserContext);



  //handle login form submit
  const handlesingUp = async (e) => {
    e.preventDefault();
    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    if (!password) {
      setError("Please enter an valid password")
      return;
    }

    if (!fullName) {
      setError("Please enter your fullname")
      return;
    }


    setError("");

    //signup api call

    try {
      let uploadedImageUrl = "";

      if (profilePic) {
        const imgUploadRes = await uploadimage(profilePic);
        uploadedImageUrl = imgUploadRes.imageUrl || "";
      }

      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        fullName,
        email,
        password,
        profileImageUrl: uploadedImageUrl
      });

      const { token, user } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(user);
        navigate("/dashboard");
      }
    } catch (error) {
      if (error.response && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again later");
      }
    }


  };



  return (
    <Authlayout>
      <div className='lg:w-[100%] h-auto md:h-full md:mt-4 flex flex-col justify-center '>
        <h3 className='text-xl font-semibold text-black'>Create an Account</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>
          Join us today by entering your details below
        </p>

        <form onSubmit={handlesingUp}>

          <ProfilePhotoselector image={profilePic} setImage={setProfilePic} />

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <Input
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label="Fullname"
              type='text'
              placeholder='john' />

            <Input
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label="Email address"
              type='text'
              placeholder='john@gmail.com' />

            <div className='col-span-2'>
              <Input
                value={password}
                onChange={({ target }) => setPassword(target.value)}
                label="Password"
                type='password'
                placeholder='Min 8 character long' />
            </div>
          </div>

          {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}

          <button type='submit' className='btn-primary'>
            SIGNUP
          </button>

          <p className='text-[13px] text-slate-800 mt-3'>
            Already have an account ? {""}
            <Link className='font-medium text-primary underline' to="/login">
              LogIn
            </Link>
          </p>
        </form>
      </div>
    </Authlayout>
  )
}

export default SingUp