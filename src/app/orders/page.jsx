export default async function Orders() {
  const res = await fetch(`${process.env.API_URL}/api/orders`);
  const orders = await res.json();

  return (
    <div>
      <h1 className="m-4 text-2xl">This is Orders Page.</h1>

      <table className="w-full mx-auto border-collapse mt-5">
        <thead>
          <tr>
            <th className="p-2.5 border border-gray-300 text-left">
              نام کاربر
            </th>
            <th className="p-2.5 border border-gray-300 text-left">ایمیل</th>
            <th className="p-2.5 border border-gray-300 text-left">
              کشور - شهر - کدپستی
            </th>
            <th className="p-2.5 border border-gray-300 text-left">جمع کل</th>
            <th className="p-2.5 border border-gray-300 text-left">وضعیت</th>
            <th className="p-2.5 border border-gray-300 text-left">تاریخ</th>
            <th className="p-2.5 border border-gray-300 text-left">محصولات</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td className="p-2.5 border border-gray-300 text-left">
                {order.user.name}
              </td>
              <td className="p-2.5 border border-gray-300 text-left">
                {order.user.email}
              </td>
              <td className="p-2.5 border border-gray-300 text-left">
                {order.user.country}-{order.user.city}-{order.user.postalCode}
              </td>
              <td className="p-2.5 border border-gray-300 text-left">
                {order.totalPrice} تومان
              </td>
              <td className="p-2.5 border border-gray-300 text-left">
                {order.status}
              </td>
              <td className="p-2.5 border border-gray-300 text-left">
                {new Date(order.createAt).toLocaleDateString("fa-IR")}
              </td>
              <td className="p-2.5 border border-gray-300 text-left">
                {order.cart.map(
                  (item) => "/" + item.title + "-" + item.quantity + "/"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
