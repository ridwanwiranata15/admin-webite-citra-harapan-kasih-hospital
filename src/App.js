
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import Doctor from './pages/doctor';
import DetailDoctor from './pages/detail_doctor';
import Specialists from './pages/specialists';
import DetailSpecialist from './pages/detail_specialists';
import Hospitals from './pages/hospitals';
import DetailHospital from './pages/detail_hospital';
import Transactions from './pages/transactions';
import TransactionDetail from './pages/transaction_detail';

function App() {
  return (
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Login/>} />
            <Route path='/dashboard' element={<Dashboard/>} />
            <Route path='/doctors' element={<Doctor/>} />
            <Route path='/doctors/detail' element={<DetailDoctor/>} />
            <Route path='/specialists' element={<Specialists/>} />
            <Route path='/specialists/detail' element={<DetailSpecialist/>} />
            <Route path='/hospitals' element={<Hospitals/>} />
            <Route path='/hospital/detail' element={<DetailHospital/>} />
            <Route path='/transactions' element={<Transactions/>} />
            <Route path='/transaction/detail' element={<TransactionDetail/>} />
        </Routes>
    </BrowserRouter>
  );
}

export default App;
