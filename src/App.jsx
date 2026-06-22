import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Workspace from './components/Workspace';

function App() {
  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Workspace />
      </main>
      <footer className="w-full py-6 border-t border-gray-200 text-center text-sm text-gray-500 font-sans tracking-wide">
        &copy; {new Date().getFullYear()} GhostPixel. Client-side only.
      </footer>
    </div>
  );
}

export default App;
