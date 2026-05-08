import React from "react";
import { useState, useEffect } from "react";
const Abcd = () => {
  const [data, setdata] = useState([]);
  const getData = async() => {
    try {
      const a = await fetch("https://dummyjson.com/products");
      const b = await a.json();
      console.log(b.products);
      setdata(b.products)
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
        <div>{data.map((each)=>(
            <div>
                <img height={200} src={each.images[0]} alt="" />
                <h6>{each.title}</h6>
                <p>{each.disvription}</p>
            </div>
        ))}</div>
      <h1>hello</h1>
      <h2>technoblade this side</h2>
      <h3>if you seen that i am dead</h3>
    </div>
  );
};

export default Abcd;
