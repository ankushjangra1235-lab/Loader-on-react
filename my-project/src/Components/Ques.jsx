import React from "react";
import { useEffect, useState } from "react";
const Ques = () => {
    const[data,setData] = useState([]);
    const getData = async()=>{
    try{
    const a = await fetch("https://dummyjson.com/posts")
    const b= await a.json;
    console.log("b.posts");
    setData(b.posts);
    }catch(error){
        console.log("error");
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
export default Ques;
