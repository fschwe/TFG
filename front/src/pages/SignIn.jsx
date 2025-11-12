import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { FetchData } from "../Services/FetchData";

import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";

import Box from "@mui/material/Box";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import * as LocalData from "../Services/RefreshLocalData";

import { Alert } from "@mui/material";

import LoadingSpinner from "../assets/LoadingSpinner/LoadingSpinner";

function Copyright(props) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {"Copyright © "}
      <Link color="inherit" href="https://deheza.ar/">
        Deheza
      </Link>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

// TODO remove, this demo shouldn't need to reset the theme.

const defaultTheme = createTheme();

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const [connError, setConnError] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await FetchData("POST", "/login", {
        username: username,
        password: password,
      });

      let data = response.data;
      console.log(response);
      if (response.data !== undefined) {
        localStorage.setItem("access_token", JSON.stringify(data.access_token));
        const permissions = await LocalData.fetchPermissions(data.access_token);
        const brands = await LocalData.fetchBrands(data.access_token);
        const sites = await LocalData.fetchSites(data.access_token);
        const competitors = await LocalData.fetchCompetitors(data.access_token);
        const bha = await LocalData.fetchBrandHasArticles(data.access_token);
        await LocalData.fetchArticles(data.access_token);
        await login({ data, permissions });
        console.log("Login successful");
      } else {
        setLoading(false);
        setError(true);
        alert("Invalid username or password");
      }
    } catch (error) {
      setLoading(false);
      setConnError(true);
      console.error("Error", error);
    }
  };

  return (
    <ThemeProvider theme={defaultTheme}>
      <Container
        component="main"
        maxWidth="xs"
        style={{ borderRadius: "20px", backgroundColor: "#f5f5f5" }}
      >
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}></Avatar>
          <Typography component="h1" variant="h5">
            Iniciar Sesión
          </Typography>
          {error ? <Alert severity="error">Credenciales erroneas</Alert> : null}
          {connError ? <Alert severity="error">Error de conexion</Alert> : null}
          {!loading ? (
            <Box
              component="form"
              onSubmit={handleLogin}
              noValidate
              sx={{ mt: 1 }}
            >
              <TextField
                margin="normal"
                required
                fullWidth
                id="username"
                label="Usuario"
                name="username"
                value={username}
                autoComplete="username"
                autoFocus
                onChange={(e) => setUsername(e.target.value)}
              />
              <TextField
                margin="normal"
                required
                fullWidth
                name="password"
                label="Conraseña"
                type="password"
                id="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <FormControlLabel
                control={<Checkbox value="remember" color="primary" />}
                label="Recordarme"
              />
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
              >
                Iniciar Sesión
              </Button>
            </Box>
          ) : (
            <LoadingSpinner />
          )}
        </Box>
        <Copyright sx={{ mt: 8, mb: 4 }} />
      </Container>
    </ThemeProvider>
  );
}
