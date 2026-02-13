import ProductCard from "./components/ProductCard";

function App() {
  return (
    <div className="bg-gray-100 min-h-screen p-10">

      <h1 className="text-3xl font-bold text-center mb-10">
        Product Store
      </h1>

      <div className="flex flex-wrap justify-center gap-8">

        <ProductCard
          name="Wireless Headphones"
          price="129.99"
          inStock={true}
        />

        <ProductCard
          name="Mechanical Keyboard"
          price="89.99"
          inStock={false}
        />

        <ProductCard
          name="Smart Watch"
          price="199.99"
          inStock={true}
        />

      </div>
    </div>
  );
}

export default App;
