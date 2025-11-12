import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { useState } from "react";
import { GetData } from "../Services/FetchData";
import { useLocalStorage } from "../hooks/useLocalStorage";

const token = JSON.parse(localStorage.getItem("access_token"));

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "left",
  color: theme.palette.text.secondary,
}));

function handleUpdate() {}

export default function SettingsPage() {
  let date = Date(localStorage.getItem("last_updated"));
  const [sites, setSites] = useLocalStorage("sites", null);
  const [brands, setBrands] = useLocalStorage("brands", null);
  const [competitors, setCompetitors] = useLocalStorage("competitors", null);
  const [brandHasArticles, setBrandHasArticles] = useLocalStorage(
    "brandHasArticles",
    null
  );
  const [articles, setArticles] = useLocalStorage("articles", null);

  const [lastUpdated, setLastUpdated] = useLocalStorage(
    "last_updated",
    new Date()
  );
  console.log("Updating data...");
  const fetchSites = async () => {
    const response = await GetData("GET", "/sites", token);
    let data = response.data;
    setSites(data);
  };
  const fetchBrands = async () => {
    const response = await GetData("GET", "/brands", token);
    let data = response.data;
    setBrands(data);
  };

  const fetchCompetitors = async () => {
    const response = await GetData("GET", "/competitors", token);
    let data = response.data;
    setCompetitors(data);
  };

  const fetchBrandHasArticles = async () => {
    const response = await GetData("GET", "/brandhasarticle", token);
    let data = response.data;
    setBrandHasArticles(data);
  };

  const fetchArticles = async () => {
    const response = await GetData("GET", "/articles", token);
    let data = response.data;
    setArticles(data);
  };

  return (
    <div>
      <h1>Ajustes</h1>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Item>Ultima actualizacion de los datos:</Item>
          <Item>{date}</Item>
          <Item>
            <Button
              variant="contained"
              onClick={() => {
                fetchBrands(token);
                fetchSites(token);
                fetchCompetitors(token);
                fetchBrandHasArticles(token);
                fetchArticles(token);
              }}
            >
              Actualizar ahora
            </Button>
          </Item>
        </Grid>
        {/* {<Grid item xs={4}>
          <Item>xs=4</Item>
        </Grid>
        <Grid item xs={8}>
          <Item>xs=8</Item>
        </Grid>} */}
      </Grid>
    </div>
  );
}
