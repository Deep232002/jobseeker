import { AlertCircle, Eye, EyeOff, Loader, Lock, Mail } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { axiosInstance } from "../../utils/axiosInstance.js";

const Login = () => {

  const nevigate=useNavigate()
  const {login}=useAuth();
  const [formData, Setformdata]=useState({
    email:"",
    password:""
  });
 


  const [formState, SetformState]=useState({
    loading:false,
    error:{},
    success:false,
    showPassword:false
    
  })

  //validation email

  const validateEmail=(email)=>{
   
     if(!email.trim()) return 'Email is required';

     //from google 
     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        return "Please enter a valid email address";
      }
      return ''
  }

  //validate password
  const validatePassword=(password)=>{
    
      if(!password.trim()) return 'Password is required'
      return ''
  }

  //handle input change
  const handleInputChanges=(e)=>{
      const {name, value}=e.target
      Setformdata(prev=>({
        ...prev,
        [name]:value
      }))

      //clear error when user enter
      if(formState.error[name]){
        SetformState(prev=>({
          ...prev,
          error:{
            ...prev.error,
            [name]:''
          }
        }))
      }
  }
   
  const validateForm=()=>{
   const error= {
    email:validateEmail(formData.email),
    password:validatePassword(formData.password)
   }

   //remove empty error
   Object.keys(error).forEach(key=>{
    if(!error[key]) delete error[key]
   })

   SetformState(prev=>({...prev, error}))

   return Object.keys(error).length === 0;
  }

  const handleSubmit=async(e)=>{
     e.preventDefault()
     
     console.log('handle')
      
     if(!validateForm()) return;

     SetformState(prev=>({...prev, loading:true}))

     try{
      //api login
      const response= await axiosInstance.post('/api/auth/login',{
        email:formData.email,
        password:formData.password
      })

      SetformState(prev=>({
        ...prev,
        loading:false,
        success:true,
        error:{}
      }))

      const {token, role}=response.data;

      if(token){
        login(response.data, token)

        //redirect based on role
        setTimeout(()=>{
          window.location.href=
          role==="employer"?"/employer-dashboard":"/find-jobs"
        },2000)
      }

     }catch(error){
      SetformState(prev=>({
        ...prev,
        loading:false,
        error: { submit : error.response?.data?.message || 'Loading faild. Please check your crendintial'}
      }))
     }
  }

  if (formState.success) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md text-center">
        
        {/* Success Icon */}
        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle className="text-green-600" size={28} />
        </div>

        <h2 className="text-2xl font-bold text-gray-800">
          Login Successful 🎉
        </h2>

        <p className="text-gray-500 mt-2">
          Welcome back! You are being redirected.
        </p>

        <div className="mt-6 flex items-center justify-center gap-3 text-indigo-600 font-medium">
          <Loader className="animate-spin" size={18} />
          <span>
            Redirecting to{" "}
            <b className="capitalize">{formdata.role}</b> dashboard...
          </span>
        </div>

      </div>
    </div>
  );
}

  return (
    <div className="min-h-screen w-full flex items-center justify-center ">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Welcome Back 👋</h1>
          <p className="text-gray-500 mt-2">
            Login to your Jobseeker account
          </p>
        </div>


        <form onSubmit={handleSubmit} className="space-y-6">
    
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChanges}
                placeholder="Enter your email"
                className={`w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
              />
            </div>
            {
              (formState.error.email || formState.error.submit) && (
                <p className="flex items-center text-sm gap-2 text-red-500">
                   <AlertCircle className=""/>
                   {formState.error.email || formState.error.submit}
                </p>
              )
            }
          </div>

     {/*password*/}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type={`${formState.showPassword ? 'text': "password"}`}
                name="password"
                value={formData.password}
                onChange={handleInputChanges}
                placeholder="Enter your password"
                className={`w-full rounded-xl border ${formState.error.password?'border-red-500': "border-gray-300"} py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
              />
              <button 
              type="button"
                 onClick={()=>SetformState(prev=>({...prev, showPassword: !prev.showPassword}))}
                 className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer"
              >
                {formState.showPassword ? <EyeOff className="w-5 h-5 text-gray-300"/>:<Eye className="w-5 h-5 text-gray-300"/>}
              </button>
            </div>
            {
              formState.error.password && (
                <p className="flex items-center text-sm gap-2 text-red-500">
                   <AlertCircle/>
                   {formState.error.password}
                </p>
              )
            }
          </div>

          <div className="flex justify-end">
            <a
              href="#"
              className="text-sm text-indigo-600 hover:underline"
            >
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={formState.loading}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition duration-300 shadow-lg"
          >
            {formState.loading ? (
              <div className="flex justify-center opacity-50">
              <Loader className="animate-spin mr-2"/>
              <span>Signing in....</span>
              </div>
            ) : (
              <span>Sign in</span>
            )}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          Don’t have an account?{" "}
          <span className="text-indigo-600 font-medium cursor-pointer hover:underline" onClick={()=>nevigate('/signup')}>
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
