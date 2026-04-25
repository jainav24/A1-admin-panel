import { useState } from 'react';
import { ref, uploadBytesResumable, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '../config/firebase';

export const useStorage = () => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);

  const uploadSvg = async (file, category, name) => {
    if (!file) return null;
    
    // Create a safe filename
    const safeName = name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const timestamp = Date.now();
    const filePath = `svg_components/${category}/${safeName}-${timestamp}.svg`;
    const storageRef = ref(storage, filePath);
    
    return new Promise((resolve, reject) => {
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        'state_changed',
        (snapshot) => {
          const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setUploadProgress(progress);
        },
        (err) => {
          setError(err);
          reject(err);
        },
        async () => {
          const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
          setUploadProgress(0);
          resolve({ downloadUrl, filePath });
        }
      );
    });
  };

  const deleteSvg = async (filePath) => {
    const storageRef = ref(storage, filePath);
    try {
      await deleteObject(storageRef);
      return true;
    } catch (err) {
      setError(err);
      return false;
    }
  };

  return { uploadSvg, deleteSvg, uploadProgress, error };
};
