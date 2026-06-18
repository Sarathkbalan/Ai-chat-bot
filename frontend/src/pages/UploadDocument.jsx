import {
  Box,
  Button,
  Input,
  Heading,
  Text
} from "@chakra-ui/react";

import { useState } from "react";
import axios from "axios";

function UploadDocument() {

  const [file, setFile] = useState(null);

  const handleUpload = async () => {

    if (!file) {
      alert("Select a PDF first");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);

    try {

      const token =
        localStorage.getItem("token");

      const res = await axios.post(
        "http://localhost:5000/api/documents/upload",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      alert("PDF Uploaded Successfully");

      console.log(res.data);

    } catch (error) {

      console.log(error);

      alert("Upload Failed");
    }
  };

  return (
    <Box p={8}>
      <Heading mb={5}>
        Upload Document
      </Heading>

      <Input
        type="file"
        accept=".pdf"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      {file && (
        <Text mt={3}>
          {file.name}
        </Text>
      )}

      <Button
        mt={5}
        colorScheme="blue"
        onClick={handleUpload}
      >
        Upload PDF
      </Button>
    </Box>
  );
}

export default UploadDocument;