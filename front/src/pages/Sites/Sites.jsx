import { Grid, Paper } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { styled } from "@mui/material/styles";
import * as LocalData from "../../Services/RefreshLocalData";
import { useState, useEffect } from "react";
import { GetData } from "../../Services/FetchData";

import LoadingSpinner from "../../assets/LoadingSpinner/LoadingSpinner";

import { Link } from "react-router-dom";
import { Button } from "@mui/material";

import IconResolver from "../../components/DashboardLayout/IconResolver";

export default function Sites() {
  const token = JSON.parse(localStorage.getItem("access_token"));
  const [sites, setSites] = useState(JSON.parse(localStorage.getItem("sites")));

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

  return (
    <div>
      <h1>Listado de sitios</h1>
      <Grid container spacing={3}>
        <Grid item xs={12} md={12} lg={12}>
          <Paper
            sx={{
              p: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <TableContainer component={Paper} style={{ marginTop: "10px" }}>
              <Table sx={{ minWidth: 700 }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell align="left">Estación</StyledTableCell>
                    <StyledTableCell align="left">Nombre</StyledTableCell>
                    <StyledTableCell align="right">Editar</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {sites.map((site, index) => (
                    <StyledTableRow key={index}>
                      <StyledTableCell component="th" scope="row">
                        {site.number}
                      </StyledTableCell>
                      <StyledTableCell align="left">
                        {site.description}
                      </StyledTableCell>
                      <StyledTableCell align="right">
                        <Link to={""}>
                          <IconResolver iconName="Edit" fontSize="medium" />
                        </Link>
                      </StyledTableCell>
                    </StyledTableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}
