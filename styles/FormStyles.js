import styled from "styled-components";
export const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
`;
export const Input = styled.input`
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  outline: none;
  transition:all 0.3s ease;
  &:focus {
    border-color: #185a9d;
    box-shadow: 0 0 5px rgba(24, 90, 157, 0.5);
  }
`;
export const Select = styled.select`
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #ddd;
  outline: none;
  background: #fff;
  font-size: 14px;
  transition: all 0.3s ease;
  &:focus {
    border-color: #185a9d;
    box-shadow: 0 0 5px rgba(24, 90, 157, 0.5);
  }
`;
export const Button = styled.button`
  padding: 12px;
  border-radius: 8px;
  background-color: #1dd1a1;
  color: white;
  border: none;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s ease;
  &:hover {
    background-color: #10ac84;
  }
`;
export const ErrorText=styled.p`
  font-size: 12px;
  color: red;
  margin:5px 0 0;
  text-align: left;
`;

