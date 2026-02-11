import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Api from "../Layout/Api";

export default function Task() {
  const [Task, setTask] = useState();

  async function show() {
    const res = await Api.get("/task");
    console.log(res);
    setTask(res.data.records);
  }

  async function trash(id) {
    await Api.delete(`/task/${id}`);
    show();
  }
  

  console.log("task:::", Task);

  useEffect(() => {
    show();
  }, []);
  return (
    <div>
      <div className="text-center mt-2">
        <NavLink className="btn btn-info mt-5 " to="/addTask">
          Add Task
        </NavLink>
      </div>
      <table className="container mt-5 table table-dark table-striped">
        <thead>
          <tr>
            <th scope="col">No.</th>
            <th scope="col">Cate Name</th>
            <th scope="col">Task Name</th>
            <th scope="col">Task Date</th>
            <th scope="col">Task Desc</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {Task?.map((ele, index) => {
            return (
              <tr>
                <th scope="row" key={index}>
                  {index + 1}
                </th>
                <td>{ele?.category?.name}</td>
                <td>{ele.task_name}</td>
                <td>{ele.task_date}</td>
                <td>{ele.task_desc}</td>
                
                <td>
                  <button
                    className="btn btn-danger me-2"
                    onClick={() => trash(ele._id)}
                  >
                    Delete
                  </button>
                  <NavLink className="btn btn-warning" to={`/addTask/${ele._id}`}>Edit</NavLink>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
