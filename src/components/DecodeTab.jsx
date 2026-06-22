import React, { useState } from 'react';
import { decodeMessage } from '../stegoUtils';

export default function DecodeTab() {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [decodedMessage, setDecodedMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setError('');
    setDecodedMessage('');
    if (file) {
      if (file.type === 'image/png' || file.type === 'image/bmp') {
        setImage(file);
        setImagePreview(URL.createObjectURL(file));
      } else {
        setError('Unsupported format. Please upload a PNG or BMP image (JPG destroys steganography).');
        setImage(null);
        setImagePreview('');
      }
    }
  };

  const handleDecode = async () => {
    if (!image) {
      setError('Please upload an image to decode.');
      return;
    }

    setIsProcessing(true);
    setError('');
    setDecodedMessage('');
    
    try {
      const result = await decodeMessage(image);
      setDecodedMessage(result);
    } catch (err) {
      setError(err.message || 'An error occurred or no hidden message found.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label className="font-sans font-medium text-sm tracking-wide uppercase">1. Upload Stego-Image (PNG/BMP)</label>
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

      {error && <p className="text-red-600 font-sans text-sm">{error}</p>}

      <button 
        onClick={handleDecode}
        disabled={isProcessing || !image}
        className="w-full bg-black text-white py-4 font-sans font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isProcessing ? 'Processing...' : 'Reveal Secret'}
      </button>

      {decodedMessage && (
        <div className="mt-8 flex flex-col gap-2">
          <label className="font-sans font-medium text-sm tracking-wide uppercase">Revealed Message</label>
          <div className="w-full border border-gray-300 p-6 bg-gray-50 font-sans whitespace-pre-wrap text-gray-800">
            {decodedMessage}
          </div>
        </div>
      )}
    </div>
  );
}
