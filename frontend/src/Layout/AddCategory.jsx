import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import Api from "./Api";
import { useNavigate, useParams } from "react-router-dom";

export default function AddCategory() {
  const { register, handleSubmit, reset } = useForm();

  const { id } = useParams();
  const redirect = useNavigate();

  async function add(data) {
    if (!id) {
      await Api.post("/category", data);
    } else {
      await Api.put(`/category/${id}`, data);
    }

    redirect("/");
  }

  async function showData() {
    const res = await Api.get("/category");
    const arr = res.data.records;
    const singleData = arr.find((ele) => ele._id == id);
    reset(singleData);
  }

  useEffect(() => {
    showData();
  }, []);

  return (
    <div>
      <h2 className="text-center mt-5">Add Category</h2>
      <form className="container my-5" onSubmit={handleSubmit(add)}>
        <div class="form-group mb-3">
          <label for="exampleInputEmail1" className="form-label">
            Enter Category :{" "}
          </label>
          <input
            type="text"
            class="form-control"
            placeholder="Enter Category"
            {...register("name")}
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
