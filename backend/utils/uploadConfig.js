import multer from 'multer';
import { uploadToIPFS } from '../helpers/ipfsUploader.js';


const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedFileTypes = [
    'image/jpeg', 
    'image/png', 
    'image/gif',
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document', // .docx
    'application/msword', // .doc
    'application/vnd.ms-excel', // .xls
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
    'text/plain',
    'application/dicom' // DICOM medical imaging files
  ];
  
  if (allowedFileTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Unsupported file type. Allowed types: JPEG, PNG, GIF, PDF, DOC, DOCX, XLS, XLSX, TXT, DICOM'), false);
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB file size limit
  }
});

const uploadWithIPFS = {
  single: (fieldName) => {
    return [
      upload.single(fieldName),
      async (req, res, next) => {
        try {
          if (!req.file) {
            return next();
          }
          
          console.log('Uploading file to IPFS from memory');
          
          const ipfsLink = await uploadToIPFS(req.file.buffer, req.file.originalname);
          
          req.file.ipfsLink = ipfsLink;
          
          console.log('IPFS upload successful:', ipfsLink);
          
          next();
        } catch (error) {
          console.error('Error in IPFS upload middleware:', error);
          return res.status(500).json({
            status: 'error',
            message: 'Failed to upload file to IPFS',
            error: error.message
          });
        }
      }
    ];
  },
  array: (fieldName, maxCount) => {
    return [
      upload.array(fieldName, maxCount),
      async (req, res, next) => {
        try {
          if (!req.files || req.files.length === 0) {
            return next();
          }
          
          console.log(`Uploading ${req.files.length} files to IPFS from memory`);
          
          const ipfsPromises = req.files.map(async (file) => {
            const ipfsLink = await uploadToIPFS(file.buffer, file.originalname);
            file.ipfsLink = ipfsLink;
            return file;
          });
          
          await Promise.all(ipfsPromises);
          
          next();
        } catch (error) {
          console.error('Error in IPFS upload middleware:', error);
          return res.status(500).json({
            status: 'error',
            message: 'Failed to upload files to IPFS',
            error: error.message
          });
        }
      }
    ];
  }
};

export default uploadWithIPFS;
