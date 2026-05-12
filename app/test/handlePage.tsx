"use client";

import { useRef } from "react";

export default function HandlePage() {
  const controllerRef =
    useRef<AbortController | null>(null);

  const sendMessage = async () => {
    
    if (controllerRef.current) {
      controllerRef.current.abort();
    }

  
    const controller = new AbortController();

    controllerRef.current = controller;

    try {
      const response = await fetch(
        "http://localhost:3001/api/message",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: "Hello from 3000",
          }),
          signal: controller.signal,
        }
      );

      const data = await response.json();

      alert(data.reply);
    } catch (error: any) {
      if (error.name === "AbortError") {
        console.log("Request cancelled");
      } else {
        console.log(error);
      }
    }
  };

  return (
    <button onClick={sendMessage}>
      Send Message
    </button>
  );
}