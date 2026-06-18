import {
  Box,
  Heading,
  Text,
  VStack,
  Spinner,
  Button,
} from "@chakra-ui/react";

import { useEffect, useState } from "react";
import axios from "axios";

function Documents() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/documents",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setDocuments(res.data);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/documents/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setDocuments((prev) =>
        prev.filter((doc) => doc._id !== id)
      );

      alert("Document deleted successfully");

    } catch (error) {
      console.error(error);
      alert("Failed to delete document");
    }
  };

  return (
    <Box p={8}>
      <Heading mb={5}>
        My Documents
      </Heading>

      {loading ? (
        <Spinner />
      ) : documents.length === 0 ? (
        <Text>
          No documents uploaded yet.
        </Text>
      ) : (
        <VStack spacing={4} align="stretch">
          {documents.map((doc) => (
            <Box
              key={doc._id}
              p={4}
              borderWidth="1px"
              borderRadius="md"
            >
              <Text fontWeight="bold">
                {doc.fileName}
              </Text>

              <Text fontSize="sm" color="gray.500">
                {doc.fileType}
              </Text>

              <Button
                mt={3}
                colorScheme="red"
                size="sm"
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to delete this document?"
                    )
                  ) {
                    handleDelete(doc._id);
                  }
                }}
              >
                Delete
              </Button>
            </Box>
          ))}
        </VStack>
      )}
    </Box>
  );
}

export default Documents;

// import {
//   Box,
//   Heading,
//   Text,
//   VStack,
//   Spinner,
//   Button,
// } from "@chakra-ui/react";

// import { useEffect, useState } from "react";
// import axios from "axios";

// function Documents() {
//   const [documents, setDocuments] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchDocuments = async () => {
//       try {
//         const token = localStorage.getItem("token");

//         const res = await axios.get(
//           "http://localhost:5000/api/documents",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           }
//         );

//         console.log(res.data);

//         setDocuments(res.data);
//       } catch (error) {
//         console.error(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDocuments();
//   }, []);

//   const handleDelete = async (id) => {
//     try {
//       const token = localStorage.getItem("token");

//       await axios.delete(
//         `http://localhost:5000/api/documents/${id}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setDocuments((prev) =>
//         prev.filter((doc) => doc._id !== id)
//       );

//       alert("Document deleted successfully");
//     } catch (error) {
//       console.error(error);
//       alert("Failed to delete document");
//     }
//   };

//   return (
//     <Box p={8}>
//       <Heading mb={5}>
//         My Documents
//       </Heading>

//       {loading ? (
//         <Spinner />
//       ) : documents.length === 0 ? (
//         <Text>
//           No documents uploaded yet.
//         </Text>
//       ) : (
//         <VStack spacing={4} align="stretch">
//           {documents.map((doc) => (
//             <Box
//               key={doc._id}
//               p={4}
//               borderWidth="1px"
//               borderRadius="md"
//             >
//               <Text fontWeight="bold">
//                 {doc.fileName}
//               </Text>

//               <Text
//                 fontSize="sm"
//                 color="gray.500"
//                 mb={2}
//               >
//                 {doc.fileType}
//               </Text>

//               {/* Document Content */}
//               <Box
//                 p={3}
//                 bg="gray.50"
//                 borderRadius="md"
//                 maxH="250px"
//                 overflowY="auto"
//               >
//                 <Text whiteSpace="pre-wrap">
//                   {doc.content ||
//                     "No extracted content available"}
//                 </Text>
//               </Box>

//               <Button
//                 mt={3}
//                 colorScheme="red"
//                 size="sm"
//                 onClick={() => {
//                   if (
//                     window.confirm(
//                       "Are you sure you want to delete this document?"
//                     )
//                   ) {
//                     handleDelete(doc._id);
//                   }
//                 }}
//               >
//                 Delete
//               </Button>
//             </Box>
//           ))}
//         </VStack>
//       )}
//     </Box>
//   );
// }

// export default Documents;