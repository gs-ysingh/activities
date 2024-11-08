import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Activities from './components/Activities/Activities';
import ActivityDetail from './components/ActivityDetail/ActivityDetail';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Activities />} ></Route>
        <Route path='/:id' element={<ActivityDetail />}></Route>
      </Routes>
    </Router>
  )
};

export default App;
