import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SignupWrapper, StrengthText } from "../styles/SignupStyles";
import Card from "../reusable/Card";
import Form from "../reusable/Form";
const Signup = () => {
  const [name, setName] = useState("");        
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [country, setCountry] = useState("");  
  const [strength, setStrength] = useState("");
  const [errors, setErrors] = useState({}); 
  const navigate = useNavigate();
  const checkStrength = (value) => {
    if (!value) {
      setStrength("");
      return;
    }
    if (value.length < 6) {
      setStrength("Weak");
    } else if (/[A-Z]/.test(value) && /[0-9]/.test(value)) {
      setStrength("Strong");
    } else {
      setStrength("Medium");
    }
  };
  const validate = () => {
    let newErrors = {};
    if (!name.trim()) {
      newErrors.name = "Full name is required";
    }
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email address";
    }
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    } else if (!/[A-Z]/.test(password)) {
      newErrors.password = "Password must include at least one uppercase letter";
    } else if (!/[0-9]/.test(password)) {
      newErrors.password = "Password must include at least one number";
    }
    if (!country) {
      newErrors.country = "Please select a country";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const userData = { name, email, password, country };
    localStorage.setItem("user", JSON.stringify(userData));
    alert("Signup successful! Please login with your credentials.");
    navigate("/login");
  };
  return (
    <SignupWrapper>
      <Card>
        <h2>Signup</h2>
        <Form
          buttonText="Signup"
          onSubmit={handleSubmit}
          fields={[
            {
              type: "text",
              placeholder: "Enter the Full Name",
              value: name,
              onChange: (e) => setName(e.target.value),
              required: true,
              error: errors.name,
            },
            {
              type: "email",
              placeholder: "Email",
              value: email,
              onChange: (e) => setEmail(e.target.value),
              required: true,
              error: errors.email,
            },
            {
              type: "password",
              placeholder: "Password",
              value: password,
              onChange: (e) => {
                setPassword(e.target.value);
                checkStrength(e.target.value);
              },
              required: true,
              error: errors.password,
            },
            {
              type: "select",   
              placeholder: "Select Country",
              value: country,
              onChange: (e) => setCountry(e.target.value),
              options: [
                { label: "India", value: "india" },
                { label: "United States", value: "usa" },
                { label: "Canada", value: "canada" },
                { label: "Australia", value: "australia" },
                { label: "Italy", value: "italy" },
                { label: "South Africa", value: "southafrica"},
                { label: "Other", value: "other" },
              ],
              required: true,
              error: errors.country,
            },
          ]}
        />
        {strength && (
          <StrengthText strength={strength}>
            {strength} password
          </StrengthText>
        )}
      </Card>
    </SignupWrapper>
  );
};
export default Signup;