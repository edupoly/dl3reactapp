import React from "react";

function Product(props) {
  return (
    <li
      style={{
        border: "1px solid #d5d2d2",
        width: "250px",
        padding: "10px",
        margin: "10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <img src={props.prod.thumbnail} style={{ width: "100%" }} alt="" />
      <b>{props.prod.title}</b>
    </li>
  );
}

export default Product;
