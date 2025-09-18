import styled from "styled-components";
export const CardWrapper = styled.div`
  background: #ffffff;
  border-radius: 12px;
  padding: 50px;
  box-shadow: 0px 10px 20px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease-in-out,box-shadow 0.2s ease-in-out;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 6px 30px rgba(0, 0, 0, 0.15);
  }
`;
export const CardHeader = styled.h3`
  font-size: 1.4rem;
  font-weight: bold;
  margin-bottom: 10px;
  color: #185a9d;
  text-align:center;
`;
export const CardContent = styled.p`
  font-size: 1rem;
  color: #333;
  line-height: 1.5;
`;
