import { GetData } from "../../Services/FetchData";
import LoadingSpinner from "../../assets/LoadingSpinner/LoadingSpinner";
import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

import { Grid, Paper } from "@mui/material";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { styled } from "@mui/material/styles";

export const SurveyDetails = () => {
  const id = useParams().id;

  const [detail, setDetail] = useState(null);
  const [head, setHead] = useState(true);
  const [loading, setLoading] = useState(true);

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
    const fetchDetail = async () => {
      console.log(id);
      const headResponse = await GetData("GET", "/surveys/" + id, token);
      let headData = headResponse.data;
      const response = await GetData("GET", "/surveys/getprices/" + id, token);
      let data = response.data;
      console.log(data);
      setLoading(false);
      setHead(headData);
      setDetail(data);
    };
    fetchDetail();
  }, []);

  return (
    <>
      <h1>Survey Details</h1>

      {loading && <LoadingSpinner />}
      {detail && head && (
        <div>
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
                        <StyledTableCell>ID</StyledTableCell>
                        <StyledTableCell align="left">SKU</StyledTableCell>
                        <StyledTableCell align="left">Nombre</StyledTableCell>
                        <StyledTableCell align="right">Precio</StyledTableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {detail.map((details) => (
                        <TableRow key={details.id}>
                          <StyledTableCell>{details.id}</StyledTableCell>
                          <StyledTableCell>
                            {details.article.sku}
                          </StyledTableCell>
                          <StyledTableCell>
                            {details.article.name}
                          </StyledTableCell>
                          <StyledTableCell align="right">
                            {details.price}
                          </StyledTableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>
          </Grid>
        </div>
      )}
    </>
  );
};
