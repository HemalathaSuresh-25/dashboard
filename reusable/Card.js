import React from "react";
import { CardWrapper, CardHeader, CardContent } from "../styles/CardStyles";
const Card = ({ title, value, children }) => {
  return (
    <CardWrapper>
      {title && <CardHeader>{title}</CardHeader>}
      <CardContent>
        {value ? <p>{value}</p> : children}
      </CardContent>
    </CardWrapper>
  );
};
export default Card;
