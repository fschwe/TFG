import { Grid, Paper } from "@mui/material";

import * as React from "react";
import Popover from "@mui/material/Popover";

import Alert from "@mui/material/Alert";
import * as LocalData from "../../Services/RefreshLocalData";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { FetchData } from "../../Services/FetchData";
import {
  InputLabel,
  TextField,
  FormControl,
  MenuItem,
  Select,
  Chip,
  Box,
} from "@mui/material";
import OutlinedInput from "@mui/material/OutlinedInput";

import { useTheme } from "@mui/material/styles";

import LoadingSpinner from "../../assets/LoadingSpinner/LoadingSpinner";

import IconResolver from "../../components/DashboardLayout/IconResolver";

import { Button } from "@mui/material";

export default function EditBrandArticle() {
  const id = useParams().id;
  const token = JSON.parse(localStorage.getItem("access_token"));

  const brands = JSON.parse(localStorage.getItem("brands"));
  const articles = JSON.parse(localStorage.getItem("articles"));
  const brandHasArticles = JSON.parse(
    localStorage.getItem("brand_has_article")
  );

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(null);
  const [brandArticleData, setBrandArticleData] = useState(null);
  const [brandName, setBrandName] = useState("");
  const [brandType, setBrandType] = useState("");
  const [error, setError] = useState(null);
  const [selectedArticles, setSelectedArticles] = useState([]);
  const handeSumbit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("submit");
    let submitList = [];
    selectedArticles.forEach((selectedArticle) => {
      let article = articles.filter(
        (article) => article.name == selectedArticle
      )[0];
      submitList.push(article.id);
    });
    console.log(submitList);
    let data = { articles: submitList };
    let response = null;
    if (id !== undefined) {
      response = await FetchData("PUT", `/brandhasarticle/${id}`, data, token);
    } else {
      response = await FetchData("POST", `/brandhasarticle`, data, token);
    }
    if (response.status == 400 || response.status == 500) {
      setError(
        "Error al grabar los datos. - Status: " +
          response.status +
          " - Mensaje de error: " +
          response.message
      );
      setAnchorEl("simple-popover");
    }
    if (response.status && (response.status == 200 || response.status == 201)) {
      await LocalData.fetchBrandHasArticles(token);
      setSuccess(true);
      setLoading(false);
    }
  };
  const handleChange = (e) => {
    console.log(e.target.value);
    setSelectedArticles(e.target.value);
  };
  useEffect(() => {
    console.log(articles);
    if (id !== undefined) {
      let filtered = brandHasArticles.filter(
        (brandhasarticle) => brandhasarticle.brands_id == id
      );
      console.log(filtered);
      setSelectedArticles([]);
      filtered.forEach((filteredArt) => {
        let article = articles.filter(
          (article) => article.id == filteredArt.articles_id
        )[0];
        setSelectedArticles((selectedArticles) => [
          ...selectedArticles,
          article.name,
        ]);
      });
      setBrandArticleData(filtered);
      setBrandName(filtered.name);
      setBrandType(filtered.type);
    }
    setLoading(false);
  }, []);

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id2 = open ? "simple-popover" : undefined;

  return (
    <div>
      <Popover
        anchorReference="anchorPosition"
        anchorPosition={{ top: 20, left: 200 }}
        anchorOrigin={{
          vertical: "center",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "center",
          horizontal: "center",
        }}
        id={id2}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        style={{ zIndex: 9999, width: "300px" }}
      >
        {error}
      </Popover>

      <h1>{id !== undefined ? "Editar" : "Nuevo"} Marca</h1>
      <Grid container spacing={3}>
        <Grid item xs={12} md={12} lg={12}>
          <Paper
            sx={{
              p: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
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
            {loading ? (
              <LoadingSpinner />
            ) : (
              <form onSubmit={handeSumbit}>
                <FormControl fullWidth style={{ marginTop: "10px" }}>
                  <InputLabel id="demo-multiple-chip-label">
                    Articulos
                  </InputLabel>
                  <Select
                    labelId="multiple-label"
                    id="multiple-select"
                    multiple
                    value={selectedArticles}
                    onChange={handleChange}
                    input={
                      <OutlinedInput
                        id="select-multiple-chip"
                        label="Articulos"
                      />
                    }
                    renderValue={(selected) => (
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                        {selected.map((value) => (
                          <Chip key={value} label={value} />
                        ))}
                      </Box>
                    )}
                  >
                    {articles.map((article) => (
                      <MenuItem key={article.id} value={article.name}>
                        {article.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button type="submit">Guardar</Button>
              </form>
            )}
          </Paper>
        </Grid>
      </Grid>
    </div>
  );
}
