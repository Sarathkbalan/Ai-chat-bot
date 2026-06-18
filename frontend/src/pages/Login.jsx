import {
  Box,
  Button,
  Input,
  VStack,
  Heading,
  Container,
  Text
} from "@chakra-ui/react";

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser(form);

      login(res.data.token);

      alert("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error.response?.data);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <Container maxW="md" py={10}>
      <Box
        p={8}
        borderWidth="1px"
        borderRadius="lg"
        shadow="lg"
      >
        <Heading mb={6} textAlign="center">
          Login
        </Heading>

        <VStack
          as="form"
          spacing={4}
          onSubmit={handleSubmit}
        >
          <Input
            placeholder="Email"
            value={form.email}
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
            value={form.password}
            onChange={(e) =>
              setForm({
                ...form,
                password: e.target.value
              })
            }
          />

          <Button
            colorScheme="teal"
            width="100%"
            type="submit"
          >
            Login
          </Button>

          <Text>
            Don't have an account?{" "}
            <Link to="/register">
              Register
            </Link>
          </Text>
        </VStack>
      </Box>
    </Container>
  );
}

export default Login;