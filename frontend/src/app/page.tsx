"use client";

import { useEffect, useState } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/hi')
      .then(res => res.text())
      .then(data => setMessage(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black p-24">
      <h1 className="text-4xl font-bold text-white">Playing with Docker</h1>
      <p className="mt-4 text-2xl text-blue-500">
        Message from Backend: {message || "Loading..."}
      </p>
    </main>
  );
}
