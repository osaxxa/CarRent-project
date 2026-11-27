import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Link} from 'react-router-dom';
import Car from '../components/Car.png';
<components />

const CoverPage =()=>{
    return (
<div style={{ backgroundColor: '#28344a', minHeight: '100vh', position: 'relative' }}>
    <div className='container-fluid'>

        <div className='d-flex justify-content-center  '>
            <h2 className='p-5 text-white'>Easy way to rent a car at a low price</h2>
        </div>

        <div  style={{ position: 'absolute', bottom: 200, right: 200, display: 'flex', gap: '10px' }}>
  <Link to="/register" className='btn btn-primary m-1 p-3'>Regist Now</Link>
  <Link to="/Login" className='btn btn-primary m-1 p-3 ' >Login</Link>
</div>


        <div style={{ position: 'absolute', bottom: 0, left: 0 }}>
            <img src={Car} alt='Car' style={{ width: '150%', height: '150%' }} />
        </div>
    </div>
</div>

    );
}
export default CoverPage;
