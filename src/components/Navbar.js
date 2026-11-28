// import UserDetails from "@/components/UserDetails";
// export default function Navbar({name}){
//   return (
//     <nav>
     
//         <h1>Welcome to the Navbar page</h1>
//             <UserDetails name={name}/>
      
//     </nav>
//   )
// }
"use client";
import { useContext } from "react";
import { UserContext } from "@/app/context/UserContext";
export default function Navbar(){
    const {name}=useContext(UserContext);
    return (
        <h2>Welcome, {name}</h2>
    );
}
