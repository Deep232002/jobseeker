import { Lock, Mail, User, Upload, AlertCircle, Loader, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../utils/axiosInstance";
import { uploadImage } from "../../utils/uploadImage";
import { useAuth } from "../../context/AuthContext";

const Signup = () => {
  const navigate = useNavigate();
  const {login} = useAuth()
  const [formdata, Setformdata] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "",
    avatar: null,
  });

  const [formState, SetformState] = useState({
    loading: false,
    error: {},
    showPassword: false,
    avatarPreview: null,
    sucess: false,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    Setformdata((prev) => ({
      ...prev,
      [name]: value,
    }));

    //clear error when user start typing
    SetformState((prev) => ({
      ...prev,
      error: { ...prev.error, [name]: "" },
    }));
  };

  const validateEmail = (email) => {
    if (!email.trim()) return "Email is required";

    //from google
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return "Please enter a valid email address";
    }
    return "";
  };
  const validatePassword = (password) => {
    if (!password.trim()) {
      return "Password is required";
    }

    if (password.length < 8) {
      return "Password must be at least 8 characters long";
    }

    if (!/[a-z]/.test(password)) {
      return "Password must contain at least one lowercase letter";
    }

    if (!/[A-Z]/.test(password)) {
      return "Password must contain at least one uppercase letter";
    }

    if (!/[0-9]/.test(password)) {
      return "Password must contain at least one number";
    }

    if (!/[!@#$%^&*]/.test(password)) {
      return "Password must contain at least one special character";
    }

    return "";
  };

  const handleRoleChange = (role) => {
    Setformdata((prev) => ({ ...prev, role }));
  };

  const validateAvatar = (file) => {
    if (!file) return { error: "No file selected", url: null };

    const allowedTypes = ["image/jpeg", "image/png"];
    const maxSize = 50 * 1024 * 1024; // 50KB

    // Type check
    if (!allowedTypes.includes(file.type)) {
      return { error: "Only JPG and PNG files are allowed", url: null };
    }

    // Size check
    if (file.size > maxSize) {
      return { error: "File size must be less than 50KB", url: null };
    }

    // ✅ Create image URL
    const imageUrl = URL.createObjectURL(file);

    return { error: "", url: imageUrl };
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    console.log(file);
    const { error, url } = validateAvatar(file);
    console.log(url, error);
    if (error) {
      SetformState((prev) => ({
        ...prev,
        error: { ...prev.error, avatar: error },
      }));
    }

    if (url) {
      Setformdata((prev) => ({
        ...prev,
        avatar: file,
      }));

      SetformState((prev) => ({
        ...prev,
        avatarPreview: url,
        error: { ...prev.error, avatar: "" },
      }));
    }

    return;
  };

  const validateForm = () => {
    console.log("validate work");
    const error = {
      fullName: !formdata.fullName ? "Enter full name" : "",
      email: validateEmail(formdata.email),
      password: validatePassword(formdata.password),
      // confirmPassword: validateConfirmPass(formdata.confirmPassword),
      role: !formdata.role ? "please select a role" : "",
      avatar: "",
    };

    console.log(error);

    //remove empty error
    Object.keys(error).forEach((key) => {
      if (!error[key]) delete error[key];
    });

    console.log(error);
    SetformState((prev) => ({ ...prev, error }));
    return Object.keys(error).length === 0;
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("submit work");

    if (!validateForm()) return;

    SetformState((prev) => ({ ...prev, loading: true }));

    try {
      //api
      let avatarURL="";

      if(formdata.avatar){
        const avaURL=await uploadImage(formdata.avatar) 
        avatarURL=avaURL.data.imageUrl
      }


      const response= await axiosInstance.post('/api/auth/register',{
              name:formdata.fullName,
              email:formdata.email,
              password:formdata.password,
              role:formdata.role,
              avatar:avatarURL || ""

            })

      //redirect 
     const {token, role}=response.data;

      if(token){
        login(response.data, token)

        //redirect based on role
        setTimeout(()=>{
          window.location.href=
          role==="employer"?"/employer-dashboard":"/find-jobs"
        },2000)
      }



      SetformState(prev=>({
        ...prev,
        loading:false,
        sucess:true
      }))
    } catch (error) {
      SetformState((prev) => ({
        ...prev,
        loading: false,
        error: {
          submit:
            error.response?.data?.message ||
            "Registration failed. Please try again",
        },
      }));
    }
  };

  useEffect(() => {
    return () => {
      if (formState.avatarPreview) {
        URL.revokeObjectURL(formState.avatarPreview);
      }
    };
  }, [formState.avatarPreview]);

  if (formState.sucess) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
  <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md text-center">
    
    {/* Success Icon */}
    <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
      
 {formState.avatarPreview ? (
  <img
    src={formState.avatarPreview}
    alt="avatar"
    className="w-12 h-12 rounded-full object-cover border border-gray-300 shadow-sm"
  />
) : (
  <CheckCircle className="text-green-600" size={22} />
)}
      
        
    </div>

    <h2 className="text-2xl font-bold text-gray-800">
      Account Created Successfully 🎉
    </h2>

    <p className="text-gray-500 mt-2">
      Welcome! Your account has been created.
    </p>

    <div className="mt-6 flex items-center justify-center gap-3 text-indigo-600 font-medium">
      <Loader className="animate-spin" size={18} />
      <span>
        Redirecting to <b className="capitalize">{formdata.role}</b> dashboard...
      </span>
    </div>

  </div>
</div>

  )
}

  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Account 🚀
          </h1>
          <p className="text-gray-500 mt-2">Sign up to get started</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="fullname"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name <sup className="text-red-500">*</sup>
            </label>
            <div className="relative">
              <User
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="text"
                id="fullname"
                value={formdata.fullName}
                name="fullName"
                onChange={handleInputChange}
                placeholder="Your full name"
                className={`w-full rounded-xl border ${
                  formState.error.fullName
                    ? "border-red-500"
                    : "border-gray-300"
                } py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              />
            </div>
            {formState.error.fullName && (
              <p className="flex items-center gap-2 mt-1 text-sm text-red-600">
                <AlertCircle size={16} className="text-red-600" />
                {formState.error.fullName}
              </p>
            )}
          </div>

          {/*email*/}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <sup className="text-red-500">*</sup>
            </label>
            <div className="relative">
              <Mail
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="email"
                name="email"
                value={formdata.email}
                onChange={handleInputChange}
                className={`w-full rounded-xl border ${
                  formState.error.email ? "border-red-500" : "border-gray-300"
                } py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                placeholder="Enter your email"
              />
            </div>
            {(formState.error.email || formState.error.submit) && (
              <p className="flex items-center gap-2 mt-1 text-sm text-red-600">
                <AlertCircle size={16} className="text-red-600" />
                {formState.error.email || formState.error.submit}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password <sup className="text-red-500">*</sup>
            </label>
            <div className="relative">
              <Lock
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={20}
              />
              <input
                type="password"
                name="password"
                value={formdata.password}
                onChange={handleInputChange}
                placeholder="Create a password"
                className={`w-full rounded-xl border ${
                  formState.error.password
                    ? "border-red-500"
                    : "border-gray-300"
                } py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500`}
              />
            </div>
            {formState.error.password && (
              <p className="flex items-center gap-2 mt-1 text-sm text-red-600">
                <AlertCircle size={16} className="text-red-600" />
                {formState.error.password}
              </p>
            )}
          </div>

          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Confirm Password <sup className="text-red-500">*</sup>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                placeholder="Confirm your password"
                className="w-full rounded-xl border border-gray-300 py-3 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div> */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Profile Picture (Optional)
            </label>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                {formState.avatarPreview ? (
                  <img
                    src={formState.avatarPreview}
                    className="w-12 h-12 rounded-full object-cover border border-gray-300 shadow-sm"
                  />
                ) : (
                  <User className="text-gray-500" size={20} />
                )}
              </div>

              <label
                htmlFor="profile"
                className="flex items-center gap-2 px-4 py-2 border border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition"
              >
                <Upload size={16} className="text-indigo-600" />
                <span className="text-sm text-gray-600">Upload photo</span>
              </label>

              <input
                type="file"
                id="profile"
                name="profile"
                onChange={handleAvatarChange}
                accept="image/png, image/jpeg"
                className="hidden"
              />
              {formState.error.avatar && (
                <p className="text-sm text-red-600">{formState.error.avatar}</p>
              )}
            </div>

            <p className="text-xs text-gray-400 mt-1">JPG or PNG (max 50KB)</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              How are you?
            </label>

            <div className="flex gap-10 mt-3 text-gray-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="employer"
                  className="w-5 h-5 accent-indigo-600"
                  onChange={(e) => handleRoleChange(e.target.value)}
                />
                <span>Employer</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="jobseeker"
                  className="w-5 h-5 accent-indigo-600"
                  onChange={(e) => handleRoleChange(e.target.value)}
                />
                <span>Jobseeker</span>
              </label>
            </div>

            {formState.error.role && (
              <p className="flex items-center gap-2 mt-1 text-sm text-red-600">
                <AlertCircle size={16} className="text-red-600" />
                {formState.error.role}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={formState.loading}
            className={`w-full py-3 rounded-xl text-white font-semibold shadow-lg flex items-center justify-center gap-2 transition-all duration-300
    ${
      formState.loading
        ? "bg-indigo-400 cursor-not-allowed opacity-70"
        : "bg-indigo-600 hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98]"
    }`}
          >
            {formState.loading ? (
              <>
                <Loader className="animate-spin" size={18} />
                <span>Creating Account...</span>
              </>
            ) : (
              <span>Create Account</span>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <span
            className="text-indigo-600 font-medium cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
