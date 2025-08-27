import { useState } from "react";
import { useSearchParams, useNavigate, Routes, Route } from "react-router-dom";
import { dataset1 } from "./data";

const Title = () => {
  let [query, setQuery] = useState("");
  let [searchParams, setSearchParams] = useSearchParams();
  let navigate = useNavigate()
  let q = searchParams.get("q");
  let data = dataset1

  function SearchResults(a) {
    setSearchParams({q:a})
    setQuery(a)
  }

  const enter = (e) => {
    if(e.key === "Enter") {
      navigate(`/search?q=${query}`)
    }
  }
  return(
      <div>
        <input type="text" onChange={(e)=>{
            let a = e.target.value
            console.log(a)
            SearchResults(a)
          }}
          onKeyDown={(e) => enter(e)}/>
        <ul>
          {
            data.map((a)=>{
              return <li>{a.title}</li>
            })
          }
        </ul>
      </div>
      //
      //
  )
}

export let Search = ({data}) => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q");

  let b = data.find(obj => obj.title === query)
  // console.log(b)
  return (
    <div>
      <p>{query}</p>
      <p>{b.title}</p>
      <p>{b.content}</p>
    </div>
  )
}

export default Title