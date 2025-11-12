import { useEffect, useState } from "react";
import { GetData } from "../../Services/FetchData";
import LoadingSpinner from "../../assets/LoadingSpinner/LoadingSpinner";
import { Link } from "react-router-dom";
import * as React from "react";
import IconResolver from "../../components/DashboardLayout/IconResolver";
import { Grid, Paper } from "@mui/material";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { styled } from "@mui/material/styles";

import Title from "../../components/DashboardLayout/Title";

export const SurveysList = () => {
  const [surveys, setSurveys] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = JSON.parse(localStorage.getItem("access_token"));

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

  useEffect(() => {
    const fetchSurveys = async () => {
      const response = await GetData("GET", "/surveys", token);
      let data = response.data;
      setLoading(false);
      setSurveys(data);
    };
    fetchSurveys();
  }, []);

  return (
    <>
      {loading && <LoadingSpinner />}
      {surveys && (
        <>
          <h1>Relevamientos</h1>
          <Grid container spacing={3}>
            <Grid item xs={12} md={12} lg={12}>
              <Paper
                sx={{
                  p: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <React.Fragment>
                  <TableContainer
                    component={Paper}
                    style={{ marginTop: "10px" }}
                  >
                    <Table sx={{ minWidth: 700 }} aria-label="customized table">
                      <TableHead>
                        <TableRow>
                          <StyledTableCell align="center">ID </StyledTableCell>
                          <StyledTableCell align="center">Boca</StyledTableCell>
                          <StyledTableCell align="center">
                            Nombre
                          </StyledTableCell>
                          <StyledTableCell align="center">
                            Direccion
                          </StyledTableCell>
                          <StyledTableCell align="center">Tipo</StyledTableCell>
                          <StyledTableCell align="center">
                            Marca
                          </StyledTableCell>
                          <StyledTableCell align="center">
                            Fecha
                          </StyledTableCell>
                          <StyledTableCell align="center">
                            Acciones
                          </StyledTableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {surveys.map((survey) => (
                          <TableRow key={survey.id}>
                            <StyledTableCell align="center">
                              {survey.id}
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              {survey.site.number}
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              {survey.competitor.name}
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              {survey.competitor.address}
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              {survey.brand.type}
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              {survey.brand.name}
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              {new Date(survey.created_at).toLocaleDateString()}
                            </StyledTableCell>
                            <StyledTableCell align="center">
                              <Link
                                to={`/dashboard/surveydetails/${survey.id}`}
                              >
                                <IconResolver iconName="Visibility" />
                              </Link>
                            </StyledTableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </React.Fragment>
              </Paper>
            </Grid>
          </Grid>
        </>
      )}
    </>
  );
};
