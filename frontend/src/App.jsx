import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import AddCategory from "./Layout/AddCAtegory";
import Navbar from "./Layout/Navbar";
import Category from "./Pages/Category";
import Task from "./Pages/Task";
import AddTask from "./Layout/AddTask";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import PrivateRoute from "./PrivateRouter/privateroute";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />


        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Category />} />
          <Route path="/addCategory" element={<AddCategory />} />
          <Route path="/addCategory/:id" element={<AddCategory />} />
          <Route path="/addTask" element={<AddTask />} />
          <Route path="/addTask/:id" element={<AddTask />} />
          <Route path="/task" element={<Task />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
