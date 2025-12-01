"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewProducts() {
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
    category: "آیفون",
  });

  const router = useRouter();

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch("/api/products", {
      method: "POST",
      header: { "content-type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push("/products");
    }
  }

  return (
    <div>
      <h1 className="m-4 text-2xl">Add the new product.</h1>
      <form
        className="w-80 p-5 m-5 bg-amber-100 rounded-lg shadow-lg"
        onSubmit={handleSubmit}
      >
        <input
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          type="text"
          name="title"
          placeholder="title"
        />
        <input
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          type="number"
          name="price"
          placeholder="price"
        />
        <input
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          type="text"
          name="image"
          placeholder="image url"
        />
        <textarea
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          name="description"
          placeholder="description"
        ></textarea>
        <select
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          name="category"
        >
          <option value="آیفون">آیفون</option>
          <option value="سامسونگ">سامسونگ</option>
          <option value="شیائومی">شیائومی</option>
        </select>
        <button
          className="ml-4 bg-sky-600 text-white border-none py-1 px-4 rounded-sm cursor-pointer transition-colors duration-300 ease-in hover:bg-sky-700"
          type="submit"
        >
          save product
        </button>
      </form>
    </div>
  );
}
