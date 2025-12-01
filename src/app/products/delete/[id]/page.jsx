"use client";
import { useParams, useRouter } from "next/navigation";

export default function DeleteProduct() {
  const router = useRouter();
  const { id } = useParams();

  async function handleDelete() {
    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      router.push("/products");
    }
  }
  return (
    <div>
      <h1 className="m-4 text-2xl">Are you sure ...?</h1>
      <button
        className="ml-4 bg-green-600 text-white border-none py-1 px-4 rounded-sm cursor-pointer transition-colors duration-300 ease-in hover:bg-green-700"
        onClick={handleDelete}
      >
        Yes
      </button>
      <button
        className="ml-4 bg-red-600 text-white border-none py-1 px-4 rounded-sm cursor-pointer transition-colors duration-300 ease-in hover:bg-red-700"
        onClick={() => {
          router.push("/products");
        }}
      >
        Cancel
      </button>
    </div>
  );
}
