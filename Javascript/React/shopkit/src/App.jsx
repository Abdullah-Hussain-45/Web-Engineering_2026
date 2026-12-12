import Header from "./component/Header";
import Hero from "./component/Hero";
import ProductCard from "./component/ProductCard";
import Footer from "./component/Footer";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <h2>Featured</h2>
        <div className="grid">
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;