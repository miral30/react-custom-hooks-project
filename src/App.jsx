import "./App.css";
import useFetch from "./components/useFetch";
import Product from "./components/Product";

function App() {
  const API_URL = "https://api.escuelajs.co/api/v1/products";
  const { data: products, loading, error } = useFetch(API_URL);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
        <div role="status" className="flex flex-col items-center mt-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-10 animate-[spin_0.8s_linear_infinite] fill-blue-700 dark:fill-blue-500"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.579 10 10 10z"
              data-original="#000000"
            />
          </svg>
          <span className="text-gray-700 font-medium mt-3">Loading…</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-white p-4">
        <div className="bg-red-50 border border-red-400 text-red-500 px-4 py-3 rounded-2xl shadow-lg w-full max-w-lg text-left">
          <strong className="block font-bold">Data fetch Error! </strong>
          <span className="block sm:inline">
            could not load data from the api
          </span>
          <p className="mt-1 text-sm italic mb-2">Error : Failed to fetch</p>
          <p className="mt-4 font-semibold">
            Please check the network connection or the API URL
          </p>
        </div>
      </div>
    );
  }

  const isDataArray = Array.isArray(products);

  // if the products exists but it's not an array then show the below warning
  if (products && !isDataArray) {
    return (
      <div className="bg-amber-100 text-amber-500 border-amber-800 rounded-2xl m-5 p-10">
        <strong>Warning:</strong> Expected a list, but got an object. keys:
        {object.keys(products).join(", ")}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4">
      <p className="p-4 text-2xl text-center text-gray-600 font-bold">Photos</p>
      <div className="max-w-8xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isDataArray &&
          products.map((product) => (
            <Product key={product.id} product={product} />
          ))}

        {(!products || products.length === 0) && (
          <p className="text-blue-500 text-center col-span-full p-7">
            No items found.
          </p>
        )}
      </div>
    </div>
  );
}
export default App;
