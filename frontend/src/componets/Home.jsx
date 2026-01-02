import { useNavigate } from "react-router-dom"

// HERO SECTION--------------------------------------------
function Home() {

  const navigate=useNavigate();

  return (
    <div className="w-full h-auto px-10 flex ">
      <div className="w-[60%] h-auto flex-col flex-1/2 mt-30 px-10">
        <h1 className="text-7xl mb-5 font-bold">
          Find Your <br />Dream Job, Faster.
        </h1>
        <p className="text-xl">
          Search Thousands of jobs opportunites in one place
        </p>
        <div className="gap-3">
          <input className="my-5 w-1/3 px-3 py-3 border border-gray-300 rounded-md bg-white" type="text" placeholder="Job Title or Keywords" />
          <button className="mx-4 px-7 py-3 bg-blue-950 text-white rounded-md  cursor-pointer" onClick={()=>navigate('/signup')}>Search</button>
        </div>
      </div>
      <div className="w-[40%] flex justify-center ">
  <img
    src="/src/assets/hero-img.png"
    alt="Hero Image"
    className="w-[60%]"
  />
</div>
    </div>
  )
}

export default Home