import React from 'react';

export default function Hero() {
  return (
    <section className="w-full py-16 text-center">
      <div className="container mx-auto px-4 max-w-2xl">
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 leading-tight">
          Secure your words within pixels.
        </h2>
        <p className="text-lg text-gray-600 font-sans tracking-wide">
          A minimalist, client-side steganography tool. No servers. Zero data transmission. Your secrets remain yours.
        </p>
      </div>
    </section>
  );
}
