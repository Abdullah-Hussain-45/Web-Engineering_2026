import { useState } from "react";

// Child Step Components
function StepOne({ data, onChange, errors }) {
  return (
    <div>
      <h3>Step 1: Personal Info</h3>
      <input
        name="fullName"
        placeholder="Full Name"
        value={data.fullName}
        onChange={onChange}
      />
      {errors.fullName && <p className="error">{errors.fullName}</p>}
    </div>
  );
}

function StepTwo({ data, onChange, errors }) {
  return (
    <div>
      <h3>Step 2: Contact Details</h3>
      <input
        name="email"
        type="email"
        placeholder="Email Address"
        value={data.email}
        onChange={onChange}
      />
      {errors.email && <p className="error">{errors.email}</p>}
    </div>
  );
}

function StepThree({ data, onChange, errors }) {
  return (
    <div>
      <h3>Step 3: Account Security</h3>
      <input
        name="password"
        type="password"
        placeholder="Password (min 8 chars)"
        value={data.password}
        onChange={onChange}
      />
      {errors.password && <p className="error">{errors.password}</p>}
    </div>
  );
}

// Parent Component owning all state
export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function validateCurrentStep() {
    const nextErrors = {};
    if (step === 1 && !formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required";
    }
    if (step === 2 && !formData.email.includes("@")) {
      nextErrors.email = "Please enter a valid email";
    }
    if (step === 3 && formData.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleNext() {
    if (validateCurrentStep()) {
      setStep((s) => s + 1);
    }
  }

  function handleBack() {
    setErrors({});
    setStep((s) => s - 1);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validateCurrentStep()) {
      console.log("Final Multi-Step Data:", formData);
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div>
        <h3>Registration Complete!</h3>
        <p>Welcome, {formData.fullName} ({formData.email})</p>
        <button
          type="button"
          onClick={() => {
            setFormData({ fullName: "", email: "", password: "" });
            setStep(1);
            setSubmitted(false);
          }}
        >
          Start Over
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <p>Step {step} of 3</p>

      {step === 1 && <StepOne data={formData} onChange={handleChange} errors={errors} />}
      {step === 2 && <StepTwo data={formData} onChange={handleChange} errors={errors} />}
      {step === 3 && <StepThree data={formData} onChange={handleChange} errors={errors} />}

      <div style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
        {step > 1 && (
          <button type="button" onClick={handleBack}>
            Back
          </button>
        )}

        {step < 3 ? (
          <button type="button" onClick={handleNext}>
            Next
          </button>
        ) : (
          <button type="submit">Submit</button>
        )}
      </div>
    </form>
  );
}