import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { useEffect, useState } from "react";
import { GetData, FetchData } from "../../Services/FetchData";

import Alert from "@mui/material/Alert";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import TextField from "@mui/material/TextField";

import LoadingSpinner from "../../assets/LoadingSpinner/LoadingSpinner";

import Button from "@mui/material/Button";

export default function NewSurvey() {
  //const [loading, setLoading] = useState(true);
  const [loadingSites, setLoadingSites] = useState(true);
  const [fired, setFired] = useState(false);
  //const [error, setError] = useState(null);
  const [sites, setSites] = useState(null);
  const [competitors, setCompetitors] = useState(null);
  const [brands, setBrands] = useState([]);
  const [brandHasArticles, setBrandHasArticles] = useState(false);
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [selectedsite, setSelectedsite] = useState("");
  const [selectedCompetitor, setSelectedCompetitor] = useState("");
  const [competitorsFiltered, setCompetitorsFiltered] = useState([]);
  const [brandInformation, setBrandInformation] = useState([]);
  const token = JSON.parse(localStorage.getItem("access_token"));
  const user_id = JSON.parse(localStorage.getItem("id"));
  const [prices, setPrices] = useState([]);
  const [publishing, setPublishing] = useState(false);

  const fetchSites = async () => {
    let data = JSON.parse(localStorage.getItem("sites"));
    //const response = await GetData("GET", "/sites", token);
    //let data = response.data;
    setLoadingSites(false);
    setSites(data);
  };
  const fetchBrands = async () => {
    //const response = await GetData("GET", "/brands", token);
    //let data = response.data;
    let data = JSON.parse(localStorage.getItem("brands"));
    setBrands(data);
  };

  const fetchCompetitors = async () => {
    //const response = await GetData("GET", "/competitors", token);
    //let data = response.data;
    let data = JSON.parse(localStorage.getItem("competitors"));
    setCompetitors(data);
  };

  const fetchBrandHasArticles = async () => {
    //const response = await GetData("GET", "/brandhasarticle", token);
    //let data = response.data;
    let data = JSON.parse(localStorage.getItem("brand_has_article"));
    setBrandHasArticles(data);
  };

  const fetchArticles = async () => {
    //const response = await GetData("GET", "/articles", token);
    //let data = response.data;
    let data = JSON.parse(localStorage.getItem("articles"));
    setArticles(data);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    let data = {
      user_id: user_id,
      competitors_id: selectedCompetitor,
      prices: prices,
    };
    console.log(data);
    setPublishing(true);
    const response = await FetchData(
      "POST",
      "/surveys/postsurvey",
      data,
      token
    );
    setSelectedsite("");
    setPublishing(false);
    console.log(response.status);
  };

  useEffect(() => {
    if (!fired) {
      console.log("i fire once");
      setFired(true);
      fetchBrands();
      fetchSites();
      fetchCompetitors();
      fetchBrandHasArticles();
      fetchArticles();
    }
  }, []);
  const handleCompetitorChange = (event) => {
    let competitorbrand = competitors.filter(
      (competitor) => competitor.id == event.target.value
    )[0].brands_id;
    let brandInformation = brands.filter(
      (brand) => brand.id == competitorbrand
    );
    let brandArticles = brandHasArticles.filter(
      (brand) => brand.brands_id == competitorbrand
    );
    let articlesToFilter = [];
    brandArticles.forEach((element) => {
      articlesToFilter.push(element.articles_id);
    });
    let filteredArticlesList = articles.filter((article) =>
      articlesToFilter.includes(article.id)
    );
    console.log(filteredArticlesList);
    setBrandInformation(brandInformation[0]);
    setSelectedCompetitor(event.target.value);
    setFilteredArticles(filteredArticlesList);
    let localPrices = [];
    filteredArticlesList.forEach((element) => {
      localPrices.push({ articles_id: element.id, price: null });
    });
    console.log(localPrices);
    setPrices(localPrices);
  };
  const handleSiteChange = (event) => {
    setSelectedsite(event.target.value);
    let competitorsFilter = competitors.filter(
      (competitor) => competitor.sites_id == event.target.value
    );
    setCompetitorsFiltered(competitorsFilter);
  };
  const handleArticleChange = (event) => {
    //console.log(event.target);
    //console.log(prices);
    //console.log(event.target.value);
    //console.log(event.target.id);
    let localPrices = prices;
    //console.log(localPrices);
    localPrices.map((element) => {
      console.log(element);
      if (element.articles_id == event.target.id) {
        element.price = event.target.value;
      }
    });
    console.log(localPrices);
    setPrices(localPrices);
  };
  return (
    <>
      <Grid container spacing={3}>
        <Grid item xs={12} md={12} lg={12}>
          <Paper
            sx={{
              p: 1,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h1>Nuevo Relevamiento</h1>
            <form onSubmit={handleSubmit}>
              {!loadingSites && !publishing ? (
                <>
                  <FormControl fullWidth>
                    <InputLabel id="site-select-label">Estación</InputLabel>
                    <Select
                      labelId="site-select-label"
                      id="sitenumber"
                      value={selectedsite}
                      label="Estación"
                      onChange={handleSiteChange}
                    >
                      {sites.map((site) => (
                        <MenuItem key={site.id} value={site.id}>
                          {site.number}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {selectedsite ? (
                    <>
                      <FormControl style={{ marginTop: "10px" }} fullWidth>
                        <InputLabel id="c-select-label">Competidor</InputLabel>
                        <Select
                          labelId="competitor-select-label"
                          id="competitorid"
                          value={selectedCompetitor}
                          label="Competidor"
                          onChange={handleCompetitorChange}
                        >
                          {competitorsFiltered.map((competitor) => (
                            // console.log(competitor),
                            <MenuItem key={competitor.id} value={competitor.id}>
                              {competitor.name}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                      {selectedCompetitor ? (
                        <div key={"competitorSection"}>
                          {
                            /* Informacion del competidor y articulos */
                            brandInformation ? (
                              <div key={"brandInfo"}>
                                <Alert
                                  severity="info"
                                  style={{ margin: "10px" }}
                                  key={"brandName"}
                                >
                                  Marca: {brandInformation.name}
                                </Alert>
                                <Alert
                                  severity="info"
                                  style={{ margin: "10px" }}
                                  key={"brandType"}
                                >
                                  Tipo: {brandInformation.type}
                                </Alert>
                                {filteredArticles
                                  ? filteredArticles.map((article) => (
                                      <FormControl
                                        key={article.id}
                                        fullWidth
                                        style={{ marginTop: "10px" }}
                                      >
                                        <TextField
                                          className="article"
                                          type="number"
                                          step={0.01}
                                          id={"" + article.id}
                                          name={article.id + ""}
                                          label={
                                            article.sku + " - " + article.name
                                          }
                                          onChange={handleArticleChange}
                                        />
                                      </FormControl>
                                    ))
                                  : null}
                                <Button
                                  style={{ marginTop: "10px" }}
                                  type="submit"
                                >
                                  Guardar
                                </Button>
                              </div>
                            ) : null
                          }
                        </div>
                      ) : (
                        <>{/* No se eligio competidor */}</>
                      )}
                    </>
                  ) : (
                    <>{/* No se eligio sitio */}</>
                  )}
                </>
              ) : (
                <LoadingSpinner />
              )}
            </form>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
}
