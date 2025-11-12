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
} from "@mui/material";

import { messages } from "../../components/DashboardLayout/Messages";

export default function Permission() {
  const [loading, setLoading] = useState(true);
  const token = JSON.parse(localStorage.getItem("access_token"));
  const [permissions, setPermissions] = useState([]);
  const [roles, setRoles] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState([]);

  const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
      backgroundColor: theme.palette.common.black,
      color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
      fontSize: 14,
    },
  }));

  const StyledTableRow = styled(TableRow)(({ theme }) => ({
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
    // hide last border
    "&:last-child td, &:last-child th": {
      border: 0,
    },
  }));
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

        setRoles(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const handleChange = (e, userId) => {
    console.log(e.target.value);
    // console.log(selectedRoles);
    // console.log(selectedRoles[userId]);
    let roles = selectedRoles;
    console.log(roles[userId]);
    roles[userId].push.apply(roles[userId], e.target.value);
    roles[userId] = Array.from(new Set(roles[userId]));
    console.log(roles[userId]);
    setSelectedRoles(roles);
    console.log(roles);
  };
  useEffect(() => {
    fetchUsers();
  }, []);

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
              <TableContainer component={Paper} style={{ marginTop: "10px" }}>
                <Table sx={{ minWidth: 700 }} aria-label="customized table">
                  <TableHead>
                    <TableRow>
                      <StyledTableCell align="left">DNI</StyledTableCell>
                      <StyledTableCell align="left">Nombre</StyledTableCell>
                      <StyledTableCell align="left">Apellido</StyledTableCell>
                      <StyledTableCell align="left">Email</StyledTableCell>
                      <StyledTableCell align="center">Rol</StyledTableCell>
                      <StyledTableCell align="right"></StyledTableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {permissions.map((permission) => {
                      return (
                        <StyledTableRow key={permission.id}>
                          <StyledTableCell component="th" scope="row">
                            {permission.username}
                          </StyledTableCell>
                          <StyledTableCell component="th" scope="row">
                            {permission.first_name}
                          </StyledTableCell>
                          <StyledTableCell align="left">
                            {permission.last_name}
                          </StyledTableCell>
                          <StyledTableCell align="left">
                            {permission.email}
                          </StyledTableCell>
                          <StyledTableCell>
                            <FormControl
                              fullWidth
                              style={{ marginTop: "10px" }}
                            >
                              <InputLabel id="demo-multiple-chip-label">
                                Rol
                              </InputLabel>
                              <Select
                                labelId="multiple-label"
                                id="multiple-select"
                                value={selectedRoles[permission.id]}
                                multiple
                                disabled
                                input={
                                  <OutlinedInput
                                    id="select-multiple-chip"
                                    label="Rol"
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
                                        label={
                                          messages.es.permissions.list[value]
                                        }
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
                          </StyledTableCell>
                          <StyledTableCell align="right">
                            <Link to={"edit/" + permission.id}>
                              <IconResolver iconName="Edit" fontSize="small" />
                            </Link>
                          </StyledTableCell>
                        </StyledTableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}
