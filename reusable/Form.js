import React from "react";
import { StyledForm, Input, Button, Select, ErrorText } from "../styles/FormStyles";
import styled from "styled-components";
const FieldWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 12px;
`;
const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: #333;
`;
const Form = ({ fields, onSubmit, buttonText }) => {
  return (
    <StyledForm onSubmit={onSubmit}>
      {fields.map((field, index) => {
        const safeValue =
          field.value !== undefined && field.value !== null
            ? typeof field.value === "object"
              ? JSON.stringify(field.value)
              : field.value
            : "";

        const safeError =
          field.error && typeof field.error === "object"
            ? JSON.stringify(field.error)
            : field.error;

        if (field.type === "select") {
          const optionsArray = Array.isArray(field.options) ? field.options : [];

          return (
            <FieldWrapper key={index}>
              {field.label && <Label>{field.label}</Label>}
              <Select
                value={safeValue}
                onChange={field.onChange}
                required={field.required}
              >
                <option disabled value="">
                  {field.placeholder || "Select an option"}
                </option>
                {optionsArray.map((opt, i) => (
                  <option
                    key={i}
                    value={
                      opt.value !== undefined
                        ? typeof opt.value === "object"
                          ? JSON.stringify(opt.value)
                          : opt.value
                          : ""
                    }
                  >
                    {opt.label!== undefined ? String(opt.label) : ""}
                  </option>
                ))}
              </Select>
              {safeError && <ErrorText>{safeError}</ErrorText>}
            </FieldWrapper>
          );
        }
        return (
          <FieldWrapper key={index}>
            {field.label && <Label>{field.label}</Label>}
            <Input
              type={field.type || "text"}
              placeholder={field.placeholder || ""}
              value={safeValue}
              onChange={field.onChange}
              required={field.required}
            />
            {safeError && <ErrorText>{safeError}</ErrorText>}
          </FieldWrapper>
        );
      })}
      <Button type="Submit">{buttonText || "Submit"}</Button>
    </StyledForm>
  );
};
export default Form;
