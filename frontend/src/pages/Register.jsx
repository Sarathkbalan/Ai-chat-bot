import {
  Box,
  Button,
  Input,
  VStack,
  Heading,
  Container
} from "@chakra-ui/react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await registerUser(form);

      alert(res.data.message);

      // Redirect to login page
      navigate("/login");

    } catch (error) {

      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
        "Registration Failed"
      );
    }
  };

  return (
    <Container maxW="md" py={10}>
      <Box
        p={8}
        borderWidth="1px"
        borderRadius="lg"
        shadow="md"
      >
        <Heading mb={6} textAlign="center">
          Register
        </Heading>

        <VStack as="form" onSubmit={handleSubmit}>
          <Input
            placeholder="Name"
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value
              })
            }
          />

          <Input
            placeholder="Email"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value
              })
            }
          />

          <Input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
          />

          <Button
            colorScheme="blue"
            width="100%"
            type="submit"
          >
            Register
          </Button>
        </VStack>
      </Box>
    </Container>
  );
}

export default Register;