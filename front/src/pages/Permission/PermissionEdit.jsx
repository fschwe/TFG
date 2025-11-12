import { Grid, Paper } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { styled } from "@mui/material/styles";
import { Link } from "react-router-dom";
import LoadingSpinner from "../../assets/LoadingSpinner/LoadingSpinner";
import IconResolver from "../../components/DashboardLayout/IconResolver";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetData, FetchData } from "../../Services/FetchData";

import {
  InputLabel,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Chip,
  Box,
  OutlinedInput,
  Button,
  Alert,
} from "@mui/material";
import { messages } from "../../components/DashboardLayout/Messages";

export default function PermissionEdit() {
  const id = useParams().id;
  const [loading, setLoading] = useState(true);
  const token = JSON.parse(localStorage.getItem("access_token"));
  const [permissions, setPermissions] = useState([]);
  const [usrData, setUsrData] = useState(null);
  const [roles, setRoles] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState([]);
  const [success, setSuccess] = useState(null);

  const fetchUsers = async () => {
    await GetData("GET", `/permissions`, token)
      .then((response) => {
        setPermissions(response.data);
        let permissionsArray = {};
        response.data.map((permission) => {
          permissionsArray[permission.id] = [];
          permission.roles.map((role) => {
            permissionsArray[permission.id].push(role.name);
          });
        });
        console.log(permissionsArray);
        setSelectedRoles(permissionsArray);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleChange = (e) => {
    console.log(e.target.value);
    setSelectedRoles(e.target.value);
    // console.log(selectedRoles);
    // console.log(selectedRoles[userId]);
  };
  useEffect(() => {
    console.log(messages.es);
    setSelectedRoles([]);
    if (id !== undefined) {
      GetData("GET", `/permissions/` + id, token).then((response) => {
        setUsrData(response.data);
        let permissionsArray = [];
        response.data.roles.map((permission) => {
          permissionsArray.push(permission.name);
        });
        setSelectedRoles(permissionsArray);
        GetData("GET", `/roles`, token).then((response) => {
          setRoles(response.data);
          setLoading(false);
        });
      });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    let data = { roles: selectedRoles };
    let response = await FetchData("PUT", `/permissions/${id}`, data, token);
    if (response.status == 400 || response.status == 500) {
      setSuccess(false);
    }
    if (response.status && (response.status == 200 || response.status == 201)) {
      setSuccess(true);
    }
    setLoading(false);
  };

  return (
    <div>
      <h1>Modificar rol</h1>
      <Grid container spacing={3}>
        <Grid item xs={12} md={12} lg={12}>
          <Paper
            sx={{
              p: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {loading ? (
              <LoadingSpinner />
            ) : (
              <>
                {success != null ? (
                  <Alert
                    severity={
                      success == true
                        ? "success"
                        : success == false
                        ? "warning"
                        : "info"
                    }
                    style={{ margin: "10px" }}
                    key={"status"}
                  >
                    {success == true
                      ? "Cambios guardados exitosamente"
                      : success == false
                      ? "Error en la carga grabacion de datos"
                      : "No hay cambios pendientes"}
                  </Alert>
                ) : null}
                <form onSubmit={handleSubmit}>
                  <FormControl
                    key={
                      id !== undefined ? usrData.id + usrData.first_name : "new"
                    }
                    fullWidth
                    style={{ marginTop: "10px" }}
                  >
                    <TextField
                      label="Nombre"
                      autoComplete="off"
                      disabled
                      defaultValue={id !== undefined ? usrData.first_name : ""}
                    />
                  </FormControl>
                  <FormControl
                    key={
                      id !== undefined ? usrData.id + usrData.last_name : "new"
                    }
                    fullWidth
                    style={{ marginTop: "10px" }}
                  >
                    <TextField
                      label="Nombre"
                      autoComplete="off"
                      disabled
                      defaultValue={id !== undefined ? usrData.last_name : ""}
                    />
                  </FormControl>
                  <FormControl
                    key={
                      id !== undefined ? usrData.id + usrData.username : "new"
                    }
                    fullWidth
                    style={{ marginTop: "10px" }}
                  >
                    <TextField
                      label="Nombre"
                      autoComplete="off"
                      disabled
                      defaultValue={id !== undefined ? usrData.username : ""}
                    />
                  </FormControl>
                  <FormControl
                    key={
                      id !== undefined ? usrData.id + usrData.email : "newEmail"
                    }
                    disabled
                    fullWidth
                    style={{ marginTop: "10px" }}
                  >
                    <TextField
                      label="Email"
                      autoComplete="off"
                      disabled
                      defaultValue={id !== undefined ? usrData.email : ""}
                    />
                  </FormControl>
                  <FormControl fullWidth style={{ marginTop: "10px" }}>
                    <InputLabel id="demo-multiple-chip-label">Rol</InputLabel>
                    <Select
                      labelId="multiple-label"
                      id="multiple-select"
                      value={selectedRoles}
                      multiple
                      onChange={handleChange}
                      input={
                        <OutlinedInput
                          id="select-multiple-chip"
                          label="Articulos"
                        />
                      }
                      renderValue={(selected) => (
                        <Box
                          sx={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: 1,
                          }}
                        >
                          {selected.map((value) => (
                            <Chip
                              key={value}
                              label={messages.es.permissions.list[value]}
                            />
                          ))}
                        </Box>
                      )}
                    >
                      {roles.map((role) => (
                        <MenuItem key={role.id} value={role.name}>
                          {messages.es.permissions.list[role.name]}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    style={{ marginTop: "10px" }}
                  >
                    Guardar
                  </Button>
                </form>
              </>
            )}
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}
