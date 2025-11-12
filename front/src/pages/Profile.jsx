import { useAuth } from "../hooks/useAuth";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";

export const ProfilePage = (props) => {
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
  };
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} md={12} lg={12}>
        <h1>Mi perfil</h1>
        <Paper
          sx={{
            p: 1,
            display: "flex",
            flexDirection: "column",
          }}
          style={{ padding: "20px" }}
        >
          <div style={{ display: "block" }}>
            <b>Usuario: </b>
            {JSON.parse(localStorage.getItem("user"))}
          </div>
          <div style={{ display: "block" }}>
            <b>Nombre: </b>
            {JSON.parse(localStorage.getItem("first_name"))}
          </div>
          <div style={{ display: "block" }}>
            <b>Apellido: </b>
            {JSON.parse(localStorage.getItem("last_name"))}
          </div>
          <div style={{ display: "block" }}>
            <b>Email: </b>
            {JSON.parse(localStorage.getItem("email"))}
          </div>
          <div style={{ display: "block", marginTop: "10px" }}>
            <Button variant="contained" onClick={handleLogout}>
              Cerrar Sesión
            </Button>
          </div>
        </Paper>
      </Grid>
    </Grid>
  );
};
