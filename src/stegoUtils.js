const DELIMITER = '###END###';

// Helper to convert a string to a binary string (e.g., 'A' -> '01000001')
function stringToBinary(str) {
  let binaryStr = '';
  for (let i = 0; i < str.length; i++) {
    const bin = str.charCodeAt(i).toString(2).padStart(8, '0');
    binaryStr += bin;
  }
  return binaryStr;
}

// Helper to convert binary string back to normal string
function binaryToString(binaryStr) {
  let str = '';
  for (let i = 0; i < binaryStr.length; i += 8) {
    const byte = binaryStr.slice(i, i + 8);
    if (byte.length === 8) {
      str += String.fromCharCode(parseInt(byte, 2));
    }
  }
  return str;
}

export function encodeMessage(imageFile, message) {
  return new Promise((resolve, reject) => {
    if (!message) {
      return reject(new Error('Message cannot be empty.'));
    }
    
    const binaryMessage = stringToBinary(message + DELIMITER);
    const img = new Image();
    const url = URL.createObjectURL(imageFile);

    img.onload = () => {
      URL.revokeObjectURL(url);

      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      // We need 4 channels per pixel (RGBA), but we can only use RGB to be safe, 
      // or we can use all RGBA. Let's use RGB to be safe against some alpha premultiplication issues,
      // but modifying alpha slightly might be noticeable. Actually, standard LSB uses R, G, B channels.
      // Let's use R, G, B, A to maximize storage.
      
      if (binaryMessage.length > data.length) {
        return reject(new Error('Image is too small to contain this message.'));
      }

      let msgIndex = 0;
      for (let i = 0; i < data.length; i++) {
        // Skip alpha channel (every 4th byte) if we want to be safe, but we can just use all if we are outputting PNG.
        // Let's use all channels.
        if (msgIndex < binaryMessage.length) {
          const bit = parseInt(binaryMessage[msgIndex], 10);
          // Set the LSB
          data[i] = (data[i] & ~1) | bit;
          msgIndex++;
        } else {
          break;
        }
      }

      ctx.putImageData(imageData, 0, 0);
      
      canvas.toBlob((blob) => {
        if (blob) {
          const newUrl = URL.createObjectURL(blob);
          resolve(newUrl);
        } else {
          reject(new Error('Failed to create image blob.'));
        }
      }, 'image/png');
    };

    img.onerror = () => {
      reject(new Error('Failed to load image.'));
    };

    img.src = url;
  });
}

export function decodeMessage(imageFile) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(imageFile);

    img.onload = () => {
      URL.revokeObjectURL(url);

      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;

      let extractedBinary = '';
      for (let i = 0; i < data.length; i++) {
        const bit = data[i] & 1;
        extractedBinary += bit.toString();
      }

      const extractedString = binaryToString(extractedBinary);
      const delimiterIndex = extractedString.indexOf(DELIMITER);

      if (delimiterIndex !== -1) {
        resolve(extractedString.substring(0, delimiterIndex));
      } else {
        reject(new Error('No hidden message found (or delimiter missing).'));
      }
    };

    img.onerror = () => {
      reject(new Error('Failed to load image.'));
    };

    img.src = url;
  });
}
