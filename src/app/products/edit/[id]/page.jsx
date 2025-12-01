"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EditProduct() {
  const { id } = useParams();
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
    category: "آیفون",
  });

  useEffect(() => {
    async function fetchProduct() {
      const res = await fetch(`/api/products/${id}`);
      const data = await res.json();
      setFormData(data.product);
    }
    fetchProduct();
  }, []);

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      router.push("/products");
    }
  }

  return (
    <div>
      <h1 className="m-4 text-2xl">Edit the product.</h1>
      <form
        className="w-80 p-5 m-5 bg-amber-100 rounded-lg shadow-lg"
        onSubmit={handleSubmit}
      >
        <input
          value={formData.title}
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          type="text"
          name="title"
          placeholder="title"
        />
        <input
          value={formData.price}
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          type="number"
          name="price"
          placeholder="price"
        />
        <input
          value={formData.image}
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          type="text"
          name="image"
          placeholder="image url"
        />
        <textarea
          value={formData.description}
          className="w-full p-2.5 mb-2.5 rounded-sm border border-slate-500"
          onChange={handleChange}
          name="description"
          placeholder="description"
        ></textarea>
        <select
          value={formData.category}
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
          save new information
        </button>
      </form>
    </div>
  );
}
