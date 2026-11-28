export default function UserDetails({name}){
  return (
    <div>
      <h1>Welcome to User Details page</h1>
      <p>UserName: {name}</p>
    </div>
  )
}
// "use client";
// import { useContext } from "react";
// import { UserContext } from "../context/UserContext";
// export default function UserDetails(){
//     const {name,setName}=useContext(UserContext);
//     return (
//         <div>
//             <h2>Profile</h2>
//             <p>UserName: {name}</p>
//             <button onClick={()=>setName("Rahul")}>
//                 Change Name</button>
//         </div>
//     );
// }
// "use client";

// import { useState, useEffect } from "react";

// export default function UserDetails() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     fetch("https://dummyjson.com/products")
//       .then(res => res.json())
//       .then(data => setProducts(data.products));
//   }, []);

//   return (
//     <div className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">

//       {products.map(product => (
//         <div key={product.id} className="bg-white p-4 rounded-lg shadow">

//           <img src={product.thumbnail} className="w-full h-40 object-contain" />

//           <h2 className="font-bold text-lg">{product.title}</h2>

//           <p>{product.description}</p>

//           <p className="font-bold text-green-600">
//             Price: ${product.price}
//           </p>

//         </div>
//       ))}

//     </div>
//   );
// }