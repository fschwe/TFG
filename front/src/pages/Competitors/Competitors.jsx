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

import { Link } from "react-router-dom";
import { Button } from "@mui/material";

import IconResolver from "../../components/DashboardLayout/IconResolver";

export default function Competitors() {
  const token = JSON.parse(localStorage.getItem("access_token"));
  const [sites, setSites] = useState(JSON.parse(localStorage.getItem("sites")));
  const brands = JSON.parse(localStorage.getItem("brands"));
  const [competitors, setCompetitors] = useState(
    JSON.parse(localStorage.getItem("competitors"))
  );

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
      <h1>Listado de competidores</h1>
      <Grid container spacing={3}>
        <Grid item xs={12} md={12} lg={12}>
          <Paper
            sx={{
              p: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Link to="edit">
              <Button variant="contained" color="primary">
                Nuevo Competidor
              </Button>
            </Link>
            <TableContainer component={Paper} style={{ marginTop: "10px" }}>
              <Table sx={{ minWidth: 700 }} aria-label="customized table">
                <TableHead>
                  <TableRow>
                    <StyledTableCell>Competidor</StyledTableCell>
                    <StyledTableCell align="left">Direccion</StyledTableCell>
                    <StyledTableCell align="right">Estacion</StyledTableCell>
                    <StyledTableCell align="right">Marca</StyledTableCell>
                    <StyledTableCell align="right">Canal</StyledTableCell>
                    <StyledTableCell align="right"></StyledTableCell>
                    <StyledTableCell align="right"></StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {competitors.map((competitor, index) => (
                    <StyledTableRow key={index}>
                      <StyledTableCell component="th" scope="row">
                        {competitor.name}
                      </StyledTableCell>
                      <StyledTableCell align="left">
                        {competitor.address}
                      </StyledTableCell>
                      <StyledTableCell align="right">
                        {
                          sites.filter(
                            (site) => site.id === competitor.sites_id
                          )[0].number
                        }
                      </StyledTableCell>
                      <StyledTableCell align="right">
                        {
                          brands.filter(
                            (brand) => brand.id === competitor.brands_id
                          )[0].name
                        }
                      </StyledTableCell>
                      <StyledTableCell align="right">
                        {
                          brands.filter(
                            (brand) => brand.id === competitor.brands_id
                          )[0].type
                        }
                      </StyledTableCell>

                      <StyledTableCell align="right">
                        <Link to={"edit/" + competitor.id}>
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
