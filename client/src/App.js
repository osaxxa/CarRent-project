import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import CoverPage from './components/CoverPage';
import Login from './components/Login';
import Register from './components/Register';
import ResetPassword from './components/ResetPassword';
import ForgotPassword from './components/ForgotPassword';
import AddCar from './components/AddCar';
import Payment from './components/Payment';
import Booking from './components/Booking';
import Main from './components/Main';
import Admin from './components/Admin';
import UpdateCar from './components/UpdateCar';
import CustomerBooking from './components/CustomerBooking';



function App() {
  return (
    <div style={{ backgroundColor: '#28344a', minHeight: '100vh', position: 'relative' }}>
      <div className='container-fluid'>
        <div className='justify-content-start'>
          <h1 className='p-4 text-primary'>CarRent</h1>
        </div>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/" element={<CoverPage />} />
              <Route path="/main" element={<Main />} />
              <Route path="/admin" element={<Admin />} />
              <Route path='/login' element={<Login />} />
              <Route path='/register' element={<Register />} />
              <Route path='/forgot-password' element={<ForgotPassword />} />
              <Route path='/reset-password' element={<ResetPassword />} />
              <Route path='/admin/add-car' element={<AddCar/>} />
              <Route path='/payment' element={<Payment/>} />
              <Route path='/booking' element={<Booking/>} />
              <Route path='/admin/updata-car' element={<UpdateCar/>} />
              <Route path='/admin/bopking' element={<CustomerBooking/>} />
            </Routes>
          </div>
        </Router>
      </div>
    </div> 
  );
}

export default App;
