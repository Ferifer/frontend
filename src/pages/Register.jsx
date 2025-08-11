import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import * as Yup from "yup";
import { register } from "../services/authService";
import { Box, Typography, Link, Alert, AlertTitle } from "@mui/material";

const Register = () => {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [registeredUser, setRegisteredUser] = useState(null);

  const initialValues = {
    name: "",
    email: "",
    password: "",
  };

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Nama diperlukan"),
    email: Yup.string().email("Email tidak valid").required("Email diperlukan"),
    password: Yup.string()
      .min(6, "Password minimal 6 karakter")
      .required("Password diperlukan"),
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    setError("");
    setSuccess(false);

    const result = await register(values.name, values.email, values.password);

    if (result.success) {
      setSuccess(true);
      setRegisteredUser(result.data.data);
      // Auto redirect setelah 3 detik
      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } else {
      setError(result.error);
    }

    setSubmitting(false);
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 8 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Register
      </Typography>

      {success && registeredUser && (
        <Alert severity="success" sx={{ mb: 3 }}>
          <AlertTitle>Registrasi Berhasil!</AlertTitle>
          Akun <strong>{registeredUser.email}</strong> telah berhasil dibuat.
          <br />
          Anda akan diarahkan ke halaman login...
        </Alert>
      )}

      {!success && (
        <>
          <AuthForm
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            isLogin={false}
            error={error}
          />
          <Typography variant="body2" sx={{ mt: 2 }}>
            Sudah punya akun? <Link href="/login">Login disini</Link>
          </Typography>
        </>
      )}
    </Box>
  );
};

export default Register;
