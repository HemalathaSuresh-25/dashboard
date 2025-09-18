import styled from "styled-components";
export const LoginWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #43cea2, #185a9d);
`;
export const Title = styled.h2`
  text-align: center;
  margin-bottom: 20px;
  color: #333;
`;
export const LoginForm = styled.form`
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
  max-width: 400px;
`;
export const Input = styled.input`
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  outline: none;
  font-size: 16px;
  &:focus {
    border-color: #185a9d;
    box-shadow: 0 0 5px rgba(24, 90, 157, 0.5);
  }
`;
export const Button = styled.button`
  background: #185a9d;
  color: white;
  padding: 12px;
  border-radius: 8px; 
  border: none;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s; 
  &:hover {
    background: #43cea2;
  }
`;
export const SecondaryButton = styled(Button)`
  background: #555;
  margin-top: 10px;
  &:hover {
    background: #333;
  }
`;
export const ErrorText = styled.p`
  font-size: 12px;
  color: red;
  margin: 5px 0 0;
  text-align: left;
`;
