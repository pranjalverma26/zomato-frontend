import React, { useState } from 'react';
import {
  Card,
  Button,
  Typography,
  Box,
  Alert
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = 'http://localhost:5000';

const UploadData = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setError('');
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a CSV or Excel file');
      return;
    }

    try {
      setUploading(true);
      setError('');

      // ✅ IMPORTANT: field name MUST be "excelFile"
      const formData = new FormData();
      formData.append('excelFile', file);

      const token = localStorage.getItem('hr_token');

      const response = await axios.post(
        `${API_BASE_URL}/api/upload/excel`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      toast.success('File uploaded successfully to GitHub (Raw)');
      console.log('UPLOAD SUCCESS:', response.data);

      setFile(null);
    } catch (err) {
      console.error('UPLOAD ERROR:', err.response?.data || err.message);
      const msg =
        err.response?.data?.message ||
        'Upload failed. Please check file format and size.';
      setError(msg);
      toast.error(msg);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card sx={{ p: 4 }}>
      <Typography variant="h5" gutterBottom>
        Upload Zomato Dataset (CSV)
      </Typography>

      <Typography variant="body2" color="text.secondary" mb={2}>
        Raw → GitHub → Fabric (Bronze)
      </Typography>

      <Box mb={2}>
        <input
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={handleFileChange}
        />
      </Box>

      {file && (
        <Typography variant="body2" mb={2}>
          Selected file: <strong>{file.name}</strong>
        </Typography>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Button
        variant="contained"
        startIcon={<CloudUploadIcon />}
        onClick={handleUpload}
        disabled={!file || uploading}
      >
        {uploading ? 'Uploading...' : 'Upload to GitHub (Raw)'}
      </Button>
    </Card>
  );
};

export default UploadData;
