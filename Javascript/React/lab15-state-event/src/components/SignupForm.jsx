import { useState } from "react";

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.includes("@")) nextErrors.email = "Enter a valid email";
    if (form.password.length < 8) nextErrors.password = "At least 8 characters";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    console.log("Submitting:", form);
    setForm({ name: "", email: "", password: "" }); // Clear fields on valid submit
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange} // Temporarily remove this line to test step 4 (input freezes)
        />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div>
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>

      <button type="submit">Sign up</button>
    </form>
  );
}