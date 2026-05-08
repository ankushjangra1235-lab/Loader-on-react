// import { useState } from 'react'
// import React from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from './assets/vite.svg'
// // import heroImg from './assets/hero.png'
// // import './App.css'
// // import Number from './Components/.Number'
// const App = () => {
//   // const [number, setNumber] = useState(0)
//   // const[color,setColor] = useState("red")
//   const [theme, setTheme] = useState("white")
//   return (
//     // // <div style={{ backgroundColor: color, height: '60vh' }}>
//     // //   <h1>{number}</h1>
//     // //   <button onClick={() => setNumber(number + 1)}>incre</button>
//     // //   <button onClick={() => setNumber(number - 1)}>decre</button>

//     //   <button onClick={()=>setColor('Green')}>Green</button>
//     //   <button onClick={()=>setColor('Black')}>Black</button>
//     //   <button onClick={()=>setColor('pink')}>pink</button>
//     //   <button onClick={()=>setColor('yellow')}>yellow</button> 
//       <div style={{backgroundColor:theme==="white" ? "white" : "black", height:"100vh" , color:theme ==="white" ? "black" :"white"}}>
//         <h3>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Beatae repellendus veniam perspiciatis tempore distinctio fugiat excepturi consequatur dolores non dicta dolore nobis enim quo adipisci, eligendi, sequi velit doloribus quaerat.</h3>
//         <button onClick={() => setTheme('black')}>dark</button>
//         <button onClick={() => setTheme('white')}>light</button>
//       </div>
//       //</div>
//   )
// }

// export default App




// import React from 'react'
// import { useState,useEffect } from 'react'
// const App = () => {
//   const[data,setData]=useState([]);

// const getData = async()=>{
//   try {
//     const a= await fetch("https://dummyjson.com/posts")
//     const b= await a.json();
//     console.log(b.posts);
//     setData(b.posts)
//   } catch (error) {
//     console.log("error");

//   }
// }
//   useEffect(()=>{
//     getData();
//   },[]);
//   return (
//     <div>
//       {data.map((each)=>(
//       <div key={each.id}>
//         <h2>{each.title}</h2>
//         <p>{each.body}</p>
//         <div >
//           {each.tags.map((item)=>(
//             <h5 key={item}>{item}</h5>
//           ))}
//         </div>
//       </div>
//       ))}
//     </div>
//   );
// }

// export default App


// import React from 'react'
// import { useState,useEffect } from 'react'
// const App = () => {
//   const[data,setData]=useState([]);

// const getData = async()=>{
//   try {
//     const a= await fetch("https://dummyjson.com/recipes")
//     const b= await a.json();
//     console.log(b.recipes);
//     setData(b.recipes)
//   } catch (error) {
//     console.log("error");

//   }
// }
//   useEffect(()=>{
//     getData();
//   },[]);
//   return (
//     <div>
//       {data.map((each)=>(
//       <div key={each.id}>
//         <h2>{each.title}</h2>
//         <p>{each.body}</p>
//         <div >
//           {each.tags.map((name)=>(
//             <h3 key={name}>{name}</h3>
//             <img src={each.image} alt={each.title} />
//           ))}
//         </div>
//       </div>
//       ))}
//     </div>
//   );
//  }

// export default App
// import React from 'react'
// import { BrowserRouter, Routes, Route} from 'react-router-dom'
// import Home from './Pages/Home'
// import About from './Pages/About'
// import NotFound from './Pages/NotFound'
// import Navbar from './Components/Navbar'
// const App = () => {
//   return (
//     <div>
//       <BrowserRouter>
//       <Navbar />
//         <Routes>
//           <Route exact path='/home' element={<Home/>} />
//           <Route exact path='/about' element={<About/>} />
//           <Route path='*' element={<NotFound/>} />
//         </Routes>
//       </BrowserRouter>
//     </div>
//   )
// }
// export default App
import React, { useEffect, useState } from "react";

const App = () => {
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Fetch API Data
  const getData = async () => {
    try {
      setLoading(true);

      const response = await fetch("https://dummyjson.com/recipes");
      const result = await response.json();

      // Loader will stay for 5 seconds
      setTimeout(() => {
        setData(result.recipes);
        setFilteredData(result.recipes);
        setLoading(false);
      }, 5000);

    } catch (error) {
      console.log("Error:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  // Filter Function
  const handleFilter = (value) => {
    setSearch(value);

    const filtered = data.filter((recipe) =>
      recipe.name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredData(filtered);
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        backgroundColor: "#f4f4f4",
        minHeight: "100vh",
      }}
    >
      {/* Heading */}
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#333",
        }}
      >
        🍲 Recipe API Project
      </h1>

      {/* Search Bar */}
      <div style={{ textAlign: "center", marginBottom: "25px" }}>
        <input
          type="text"
          placeholder="Search Recipe..."
          value={search}
          onChange={(e) => handleFilter(e.target.value)}
          style={{
            padding: "12px",
            width: "300px",
            borderRadius: "8px",
            border: "1px solid gray",
            fontSize: "16px",
            outline: "none",
          }}
        />
      </div>

      {/* Loader */}
      {loading ? (
        <div style={{ textAlign: "center", marginTop: "100px" }}>
          <h2>Loading Recipes...</h2>

          <div
            style={{
              width: "60px",
              height: "60px",
              border: "7px solid lightgray",
              borderTop: "7px solid blue",
              borderRadius: "50%",
              margin: "20px auto",
              animation: "spin 1s linear infinite",
            }}
          ></div>

          {/* Loader Animation */}
          <style>
            {`
              @keyframes spin {
                0% {
                  transform: rotate(0deg);
                }
                100% {
                  transform: rotate(360deg);
                }
              }
            `}
          </style>
        </div>
      ) : (
        // Cards
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredData.map((each) => (
            <div
              key={each.id}
              style={{
                backgroundColor: "white",
                borderRadius: "12px",
                overflow: "hidden",
                boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
                transition: "0.3s",
              }}
            >
              {/* Recipe Image */}
              <img
                src={each.image}
                alt={each.name}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              {/* Recipe Details */}
              <div style={{ padding: "15px" }}>
                <h2 style={{ marginBottom: "10px", color: "#222" }}>
                  {each.name}
                </h2>

                <p>
                  <strong>Cuisine:</strong> {each.cuisine}
                </p>

                <p>
                  <strong>Difficulty:</strong> {each.difficulty}
                </p>

                <p>
                  <strong>Rating:</strong> ⭐ {each.rating}
                </p>

                {/* Tags */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "12px",
                  }}
                >
                  {each.tags.map((tag, index) => (
                    <span
                      key={index}
                      style={{
                        backgroundColor: "#007bff",
                        color: "white",
                        padding: "6px 10px",
                        borderRadius: "15px",
                        fontSize: "13px",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default App;