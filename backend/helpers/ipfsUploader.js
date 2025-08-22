import axios from 'axios';
import FormData from 'form-data';
import dotenv from 'dotenv';
dotenv.config();


export const uploadToIPFS = async (fileBuffer, fileName) => {
  try { 
    const formData = new FormData();
    
    formData.append('file', fileBuffer, { filename: fileName });
    
    const ipfsUrl = process.env.IPFS_API_URL || 'http://localhost:5001';
    const response = await axios.post(`${ipfsUrl}/api/v0/add`, formData, {
      headers: {
        ...formData.getHeaders(),
      },
      maxBodyLength: Infinity,
      maxContentLength: Infinity
    });
    
    const result = response.data;
    
    const hash = result.Hash || result.hash;
    
    if (!hash) {
      throw new Error('No hash returned from IPFS');
    }
    
    const ipfsGateway = process.env.IPFS_GATEWAY_OUTSIDE || 'https://ipfs.io/ipfs';
    const ipfsLink = `${ipfsGateway}/${hash}`;
    
    return ipfsLink;
  } catch (error) {
    console.error('Error uploading to IPFS:', error.message);
    if (error.response) {
      console.error('IPFS response error:', error.response.data);
    }
    throw error;
  }
};
