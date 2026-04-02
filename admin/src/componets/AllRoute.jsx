import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import Dashboard from '../pages/Dasbord'
import MoviesPage from '../pages/Movie'
import MovieForm from '../pages/Movieform'
import RatingsPage from '../pages/rating'

const AllRoute = () => {
  return (
    <>
    <Routes>
        <Route element={<Home/>} path='/'/>
        <Route element={<Dashboard/>} path='/dashbord'/>
        <Route element={<MoviesPage/>} path='/movie'/>
        <Route element={<MovieForm/>} path='/movieform'/>
        <Route element={<Home/>} path='/'/>
        <Route element={<RatingsPage/>} path='/'/>




    </Routes>
    
    
    
    </>
  )
}

export default AllRoute