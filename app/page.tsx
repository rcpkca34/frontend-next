"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Yükleniyor...");

  useEffect(() => {
    fetch("http://localhost:8000/")
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch(() => {
        setMessage("Backend'e bağlanılamadı.");
      });
  }, []);

  return (
    <main
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        flexDirection: "column",
        fontFamily: "Arial",
      }}
    >
      <h1>Next.js Frontend</h1>
      <h2>{message}</h2>
    </main>
  );
}