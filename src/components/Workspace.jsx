import React, { useState } from 'react';
import EncodeTab from './EncodeTab';
import DecodeTab from './DecodeTab';

export default function Workspace() {
  const [activeTab, setActiveTab] = useState('encode');

  return (
    <section className="w-full py-12 px-4 mb-20">
      <div className="container mx-auto max-w-4xl bg-white border border-gray-200 shadow-sm p-6 md:p-12">
        <div className="flex border-b border-gray-300 mb-8">
          <button
            onClick={() => setActiveTab('encode')}
            className={`flex-1 py-4 text-center font-sans font-medium tracking-widest uppercase transition-colors ${
              activeTab === 'encode' 
                ? 'border-b-2 border-black text-black' 
                : 'text-gray-400 hover:text-black'
            }`}
          >
            Encode (Hide Data)
          </button>
          <button
            onClick={() => setActiveTab('decode')}
            className={`flex-1 py-4 text-center font-sans font-medium tracking-widest uppercase transition-colors ${
              activeTab === 'decode' 
                ? 'border-b-2 border-black text-black' 
                : 'text-gray-400 hover:text-black'
            }`}
          >
            Decode (Reveal Data)
          </button>
        </div>

        <div className="min-h-[400px]">
          {activeTab === 'encode' ? <EncodeTab /> : <DecodeTab />}
        </div>
      </div>
    </section>
  );
}
