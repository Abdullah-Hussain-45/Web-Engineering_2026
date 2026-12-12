import Counter from "./components/Counter";
import SignupForm from "./components/SignupForm";
import TodoApp from "./components/TodoApp";
import MultiStepForm from "./components/MultiStepForm";

export default function App() {
  return (
    <main style={{ maxWidth: "700px", margin: "0 auto", padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Week 15 — State & Events</h1>

      <section style={{ marginBottom: "32px" }}>
        <h2>Class Activity A: Working Counter</h2>
        <Counter />
      </section>

      <hr />

      <section style={{ marginBottom: "32px" }}>
        <h2>Class Activity B: Signup Form</h2>
        <SignupForm />
      </section>

      <hr />

      <section style={{ marginBottom: "32px" }}>
        <h2>Homework Task 1: To-Do List</h2>
        <TodoApp />
      </section>

      <hr />

      <section style={{ marginBottom: "32px" }}>
        <h2>Homework Task 2: Multi-Step Form</h2>
        <MultiStepForm />
      </section>
    </main>
  );
}