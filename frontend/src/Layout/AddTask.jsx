import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Api from "./Api";
import { useNavigate, useParams } from "react-router-dom";

export default function AddTask() {
  const { register, handleSubmit, reset } = useForm();

  const { id } = useParams();
  const redirect = useNavigate();

  const [category, setCategory] = useState([]);

  async function add(data) {
    console.log(data);
    if (!id) {
      await Api.post("/task", data);
    } else {
      await Api.put(`/task/${id}`, data);
    }

    redirect("/task");
  }

  async function showData() {
    const res = await Api.get("/task");
    const arr = res.data.records;
    const singleData = arr.find((ele) => ele._id == id);
    reset(singleData);
  }

  async function CateData() {
    const res = await Api.get("/category");
    setCategory(res.data.records);
  }

  useEffect(() => {
    showData();
    CateData();
  }, []);

  return (
    <div>
      <h2 className="text-center mt-5">Add Task</h2>
      <form className="container my-5" onSubmit={handleSubmit(add)}>
        <div>
          <label className="form-label">Select Category : </label>
          <select
            className="form-select"
            name="category"
            id=""
            {...register("category")}
          >
            <option className="form-control" selected disabled>
              --Select Category--
            </option>
            {category?.map((ele, index) => {
              return (
                <option key={index} value={ele._id}>
                  {ele.name}
                </option>
              );
            })}
          </select>
        </div>
        <div class="form-group mb-3">
          <label for="exampleInputEmail1" className="form-label">
            Enter Task Name :{" "}
          </label>
          <input
            type="text"
            class="form-control"
            placeholder="Enter Task Name"
            {...register("task_name")}
          />
        </div>
        <div class="form-group mb-3">
          <label className="form-label">Enter Task Date : </label>
          <input
            type="date"
            class="form-control"
            placeholder="Enter Task Date"
            {...register("task_date")}
          />
        </div>
        <div class="form-group mb-3">
          <label for="exampleInputEmail1" className="form-label">
            Enter Task Name :{" "}
          </label>
          <input
            type="text"
            class="form-control"
            placeholder="Enter Task Description"
            {...register("task_desc")}
          />
        </div>
        {id ? (
          <button type="submit" class="btn btn-warning">
            Update
          </button>
        ) : (
          <button type="submit" class="btn btn-primary">
            Submit
          </button>
        )}
      </form>
    </div>
  );
}
