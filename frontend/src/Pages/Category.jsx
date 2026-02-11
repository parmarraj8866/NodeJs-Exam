import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Api from "../Layout/Api";

export default function Category() {
  const [category, setCategory] = useState([]);

  async function show() {
    const res = await Api.get("/category");
    console.log(res);
    setCategory(res.data.records);
  }

  async function trash(id) {
    await Api.delete(`/category/${id}`);
    show();
  }

  console.log("category -- ", category);

  useEffect(() => {
    show();
  }, []);
  return (
    <div>
      <div className="text-center mt-2">
        <NavLink className="btn btn-info mt-5 " to="/addCategory">
          Add Category
        </NavLink>
      </div>
      <table className="container mt-5 table table-dark table-striped">
        <thead>
          <tr>
            <th scope="col">No.</th>
            <th scope="col">Name</th>
            <th scope="col">CreatedAt</th>
            <th scope="col">UpdatedAt</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {category?.map((ele, index) => {
            return (
              <tr>
                <th scope="row" key={index}>
                  {index + 1}
                </th>
                <td>{ele.name}</td>
                <td>{new Date(ele.createdAt).toLocaleString()}</td>
                <td>{new Date(ele.updatedAt).toLocaleString()}</td>
                <td>
                  <button
                    className="btn btn-danger me-2"
                    onClick={() => trash(ele._id)}
                  >
                    Delete
                  </button>
                  <NavLink className="btn btn-warning" to={`/addCategory/${ele._id}`}>Edit</NavLink>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
