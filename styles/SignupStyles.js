import styled from "styled-components";
export const SignupWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #43cea2, #185a9d);
  padding: 20px;
`;
export const SignupForm = styled.form`
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  max-width: 400px;
  h2 {
    margin-bottom: 10px;
    text-align: center;
    color: #185a9d;
  }
`;
export const StrengthText = styled.p`
  font-size: 14px;
  font-weight: bold;
  color: ${({ strength }) =>
    strength === "Weak"?"red" : strength === "Medium" ? "orange" : "green"};
  margin: 0;
  text-align: left;
`;
