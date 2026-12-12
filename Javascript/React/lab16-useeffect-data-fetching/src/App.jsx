import TitleCounter from "./components/TitleCounter";
import CartSummary from "./components/CartSummary";
import UserList from "./components/UserList";
import DebouncedSearch from "./components/DebouncedSearch";

export default function App() {
  return (
    <main style={{ maxWidth: "750px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Week 16 — useEffect   & Data Fetching</h1>

      <section style={{ marginBottom: "28px" }}>
        <h2>Class Activity A: Title Effect</h2>
        <TitleCounter />
      </section>

      <hr />

      <section style={{ marginBottom: "28px" }}>
        <h2>Class Activity B: Derived State (No Bad Effects)</h2>
        <CartSummary />
      </section>

      <hr />

      <section style={{ marginBottom: "28px" }}>
        <h2>User Directory (Activity C + Practice Activities 1–3)</h2>
        <UserList />
      </section>

      <hr />

      <section style={{ marginBottom: "28px" }}>
        <h2>Homework Task 1: Debounced API Search</h2>
        <DebouncedSearch />
      </section>
    </main>
  );
}