import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import * as Yup from "yup";
import { login } from "../services/authService";
import { Box, Typography, Link } from "@mui/material";

const Login = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const initialValues = {
    email: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    email: Yup.string().email("Email tidak valid").required("Email diperlukan"),
    password: Yup.string().required("Password diperlukan"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      await login(values.email, values.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login gagal");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 8 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Login
      </Typography>
      <AuthForm
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        isLogin={true}
        error={error}
      />
      <Typography variant="body2" sx={{ mt: 2 }}>
        Belum punya akun? <Link href="/register">Daftar disini</Link>
      </Typography>
    </Box>
  );
};

export default Login;
