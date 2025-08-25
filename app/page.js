"use client";

import { useEffect, useState } from "react";
import { useRef } from "react";
import Link from "next/link";

export default function Home() {
const nameInputRef = useRef();
const emailInputRef = useRef();

   function submitFormHandler(event) {
    event.preventDefault();
  
   const enteredName = nameInputRef.current.value;
   const enteredEmail = emailInputRef.current.value;


   }
  console.log('Executing....!');
  const [message, setMessage] = useState("");
   
  useEffect(() => {
    fetch("/api/hello")
    .then((res) => res.json())
    .then((data) => {
      setMessage(data.message);
    })
    .catch((err) => console.error('Error fetching:', err))
  }, []);

  
  
  return (
    <>
    <main>
      <img src="/logo.png" alt="A server surrounded by magic sparkles." />
      <h1>Welcome to this NextJS Course!</h1>
      <p>🔥 Let&apos;s get started! 🔥</p>
      <p>From Backend: {message}</p>
      <Link href="/about">About Us</Link>
      <form onSubmit={submitFormHandler}>
      <h2>Login</h2>
      <label>
       Name:  <input type="text" id="name" ref={nameInputRef}/>
      </label>
            <label>
       Email: <input type="text" id="email" ref={emailInputRef}/>
      </label>
        <button type="submit" >Submit</button>
    </form>
    </main>
    
    </>
  );
}
