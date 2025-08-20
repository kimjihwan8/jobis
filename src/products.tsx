import React from "react";
import { useParams } from "react-router-dom";

function Products(props) {
  let { id } = useParams()
  console.log(props.data[Number(id)-1])
  return (
    <div>
      <p>id : {props.data[Number(id)-1].id}</p>
      <p>title : {props.data[Number(id)-1].title}</p>
      <p>content : {props.data[Number(id)-1].content}</p>
    </div>
  )
}

export default Products;