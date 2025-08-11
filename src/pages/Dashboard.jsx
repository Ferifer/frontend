import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getToken, logout } from "../services/authService";
import { Button, Typography, Box } from "@mui/material";
import { jwtDecode } from "jwt-decode";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      navigate("/login");
      return;
    }

    // Decode token untuk mendapatkan info user (contoh sederhana)
    try {
      const payload = jwtDecode(token);
      setUser(payload);
      console.log("User info:", payload);
    } catch (err) {
      console.error("Error decoding token:", err);
    }
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 8, textAlign: "center" }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Selamat Datang di Dashboard
      </Typography>
      {user && (
        <Typography variant="body1" gutterBottom>
          Anda login sebagai: ({user.email})
        </Typography>
      )}
      <Button
        variant="contained"
        color="error"
        onClick={handleLogout}
        sx={{ mt: 3 }}
      >
        Logout
      </Button>
    </Box>
  );
};

export default Dashboard;
