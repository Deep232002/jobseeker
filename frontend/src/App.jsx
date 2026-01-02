
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate

} from 'react-router-dom'
import Userprofile from './pages/Userprofile'
import LandingPage from './pages/LandingPage/LandingPage'
import Signup from './pages/Auth/Signup'
import { LogIn } from 'lucide-react'
import Login from './pages/Auth/Login'
import { AuthProvider } from './context/AuthContext'
import EmployerDashboard from './pages/Employer/EmployerDashboard'
import JobSeekerDashboard from './pages/JobSeeker/JobSeekerDashboard/'
import JobDetails from './pages/JobSeeker/JobDetails'

function App() {

  return (
    <AuthProvider>
      {/* <Navbar />
      <Home />
      <Categories />
      <Features />
      <Footer /> */}
      {/* <Userprofile/> */}

   <Router>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/employer-dashboard' element={<EmployerDashboard/>}/>
      <Route path='/jobseeker-dashboard' element={<JobSeekerDashboard/>}/>
      <Route path='/find-jobs' element={<JobDetails/>}/>
      
      <Route path='*' element={<Navigate to='/' replace/>}/>
    </Routes>
   </Router>

    </AuthProvider>
  )
}

export default App
