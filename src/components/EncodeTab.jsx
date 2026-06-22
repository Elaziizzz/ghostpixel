import React, { useState, useRef } from 'react';
import { encodeMessage } from '../stegoUtils';

export default function EncodeTab() {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [message, setMessage] = useState('');
  const [outputImage, setOutputImage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setError('');
    setOutputImage('');
    if (file) {
      if (file.type === 'image/png' || file.type === 'image/bmp') {
        setImage(file);
        setImagePreview(URL.createObjectURL(file));
      } else {
        setError('Unsupported format. Please upload a PNG or BMP image.');
        setImage(null);
        setImagePreview('');
      }
    }
  };

  const handleEncode = async () => {
    if (!image) {
      setError('Please upload a cover image.');
      return;
    }
    if (!message) {
      setError('Please enter a secret message to hide.');
      return;
    }

    setIsProcessing(true);
    setError('');
    
    try {
      const resultUrl = await encodeMessage(image, message);
      setOutputImage(resultUrl);
    } catch (err) {
      setError(err.message || 'An error occurred during encoding.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label className="font-sans font-medium text-sm tracking-wide uppercase">1. Upload Cover Image (PNG/BMP)</label>
        <div className="relative border-2 border-dashed border-gray-300 hover:border-black transition-colors duration-300 p-8 flex flex-col items-center justify-center text-center cursor-pointer bg-white">
          <input 
            type="file" 
            accept=".png, .bmp, image/png, image/bmp" 
            onChange={handleImageChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          {imagePreview ? (
            <img src={imagePreview} alt="Preview" className="max-h-48 object-contain mb-4" />
          ) : (
            <div className="py-8">
              <p className="text-gray-500 font-sans">Drag and drop or click to upload</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label className="font-sans font-medium text-sm tracking-wide uppercase">2. Secret Message</label>
        <textarea 
          rows="5"
          className="w-full border border-gray-300 p-4 font-sans focus:outline-none focus:border-black transition-colors resize-none"
          placeholder="Enter your secret text here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        ></textarea>
      </div>

      {error && <p className="text-red-600 font-sans text-sm">{error}</p>}

      <button 
        onClick={handleEncode}
        disabled={isProcessing}
        className="w-full bg-black text-white py-4 font-sans font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isProcessing ? 'Processing...' : 'Embed Secret Message'}
      </button>

      {outputImage && (
        <div className="mt-8 flex flex-col gap-4 border border-gray-200 p-6 bg-gray-50">
          <h3 className="font-serif text-xl font-bold text-center">Success!</h3>
          <p className="text-center font-sans text-sm text-gray-600 mb-4">Your secret message has been hidden within the image.</p>
          <img src={outputImage} alt="Stego Output" className="max-h-64 object-contain mx-auto border border-gray-300" />
          <a 
            href={outputImage} 
            download="ghostpixel-encoded.png"
            className="mt-4 w-full block text-center border-2 border-black bg-white text-black py-3 font-sans font-medium tracking-widest uppercase hover:bg-black hover:text-white transition-colors"
          >
            Download Image
          </a>
        </div>
      )}
    </div>
  );
}
