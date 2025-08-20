import { Routes, Route, useNavigate } from "react-router-dom";
import { useState } from "react";
import { dataset, dataset1 } from "./data";
import Products from "./products";
import Title from "./title"
import { Search } from "./title";

const App = () => {
  let [data, setData] = useState(dataset)
  let navigate = useNavigate()

  function handleClick(id) {
    navigate(`/products/${id}`)
  }
  return (
    <>
        {
          data.map((a,i) => (
          <button key={i+1} onClick={()=>{handleClick(a.id)}}>{a.title}<br/></button>
        ))}
      <Routes>
        <Route path="/" element={<h1>home</h1>} />
        <Route path="/products/:id" element={<Products data={data} />} />
        <Route path="/title" element={<Title />} />
        <Route path="/search" element={<Search data={dataset1} />} />
      </Routes>
      <button onClick={()=>{navigate('/title')}}>title</button>
    </>
  );
};

export default App;
