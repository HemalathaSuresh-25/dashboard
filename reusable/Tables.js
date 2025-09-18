import React from "react";
import styled from "styled-components";
const TableWrapper = styled.div`
  margin-top: 20px;
`;
const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  th, td {
    border: 1px solid #ddd;
    padding: 8px;
  }
  th {
    background: #333;
    color: white;
  }
  tr:nth-child(even) {
    background: #f2f2f2;
  }
`;
const Tables = ({ data, columns, title }) => {
  return (
    <TableWrapper>
      {title && <h4>{title}</h4>}
      <StyledTable>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              {columns.map((col) => (
                <td key={col}>{row[col]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </StyledTable>
    </TableWrapper>
  );
};
export default Tables;
