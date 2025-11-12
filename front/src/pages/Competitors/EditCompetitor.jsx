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
} from "@mui/material";

import LoadingSpinner from "../../assets/LoadingSpinner/LoadingSpinner";

import { Button } from "@mui/material";

export default function EditCompetitor() {
  const id = useParams().id;
  const token = JSON.parse(localStorage.getItem("access_token"));
  const [sites, setSites] = useState(JSON.parse(localStorage.getItem("sites")));
  const brands = JSON.parse(localStorage.getItem("brands"));
  const [competitors, setCompetitors] = useState(
    JSON.parse(localStorage.getItem("competitors"))
  );
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(null);
  const [competitorData, setCompetitorData] = useState(null);
  const [competitorName, setCompetitorName] = useState("");
  const [competitorAddress, setCompetitorAddress] = useState("");
  const [competitorSite, setCompetitorSite] = useState("");
  const [competitorBrand, setCompetitorBrand] = useState("");
  const [error, setError] = useState(null);
  const [competitorLatitud, setCompetitorLatitud] = useState("");
  const [competitorLongitud, setCompetitorLongitud] = useState("");
  const handeSumbit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let data = {
      brands_id: competitorBrand,
      sites_id: competitorSite,
      name: competitorName,
      address: competitorAddress,
      latitude: competitorLatitud,
      longitude: competitorLongitud,
    };
    let response = null;
    if (id !== undefined) {
      response = await FetchData("PUT", `/competitors/${id}`, data, token);
    } else {
      response = await FetchData("POST", `/competitors`, data, token);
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
      await LocalData.fetchCompetitors(token);
      setCompetitorData(data);
      setSuccess(true);
      setLoading(false);
    }
    console.log(response);
  };
  const handleNameChange = (e) => {
    setCompetitorName(e.target.value);
  };
  const handleLatitudChange = (e) => {
    setCompetitorLatitud(e.target.value);
  };
  const handleLongitudChange = (e) => {
    setCompetitorLongitud(e.target.value);
  };

  const handleAddressChange = (e) => {
    setCompetitorAddress(e.target.value);
  };
  const handleSiteChange = (e) => {
    setCompetitorSite(e.target.value);
  };
  const handleBrandChange = (e) => {
    setCompetitorBrand(e.target.value);
  };

  useEffect(() => {
    if (id !== undefined) {
      let filtered = competitors.filter((competitor) => competitor.id == id)[0];
      console.log(filtered);
      setCompetitorData(filtered);
      setCompetitorName(filtered.name);
      setCompetitorAddress(filtered.address);
      setCompetitorSite(filtered.sites_id);
      setCompetitorBrand(filtered.brands_id);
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

      <h1>{id !== undefined ? "Editar" : "Nuevo"} Competidor</h1>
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
                <FormControl
                  key={
                    id !== undefined
                      ? competitorData.id + competitorData.name
                      : "new"
                  }
                  fullWidth
                  style={{ marginTop: "10px" }}
                >
                  <TextField
                    label="Nombre"
                    autoComplete="off"
                    defaultValue={id !== undefined ? competitorData.name : ""}
                    onChange={handleNameChange}
                  />
                </FormControl>
                <FormControl
                  key={
                    id !== undefined
                      ? competitorData.id + competitorData.address
                      : "newAddress"
                  }
                  fullWidth
                  style={{ marginTop: "10px" }}
                >
                  <TextField
                    label="Dirección"
                    autoComplete="off"
                    defaultValue={
                      id !== undefined ? competitorData.address : ""
                    }
                    onChange={handleAddressChange}
                  />
                </FormControl>
                <FormControl
                  key={
                    id !== undefined
                      ? competitorData.id + competitorData.latitud
                      : "new"
                  }
                  fullWidth
                  style={{ marginTop: "10px" }}
                >
                  <TextField
                    label="Latitud"
                    autoComplete="off"
                    defaultValue={
                      id !== undefined ? competitorData.latitud : ""
                    }
                    onChange={handleLatitudChange}
                  />
                </FormControl>
                <FormControl
                  key={
                    id !== undefined
                      ? competitorData.id + competitorData.longitud
                      : "new"
                  }
                  fullWidth
                  style={{ marginTop: "10px" }}
                >
                  <TextField
                    label="Longitud"
                    autoComplete="off"
                    defaultValue={
                      id !== undefined ? competitorData.longitud : ""
                    }
                    onChange={handleLongitudChange}
                  />
                </FormControl>
                <FormControl style={{ marginTop: "10px" }} fullWidth>
                  <InputLabel id="c-select-label">Estación</InputLabel>
                  <Select
                    labelId="competitor-select-label"
                    id="competitorid"
                    defaultValue={
                      id !== undefined ? competitorData.sites_id : ""
                    }
                    value={competitorSite}
                    label="Estación"
                    onChange={handleSiteChange}
                  >
                    {sites.map((site) => (
                      // console.log(competitor),
                      <MenuItem key={site.id} value={site.id}>
                        {site.number}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl style={{ marginTop: "10px" }} fullWidth>
                  <InputLabel id="c-select-label">Marca</InputLabel>
                  <Select
                    labelId="competitor-select-label"
                    id="competitorid"
                    defaultValue={
                      id !== undefined ? competitorData.brands_id : ""
                    }
                    value={competitorBrand}
                    label="Estación"
                    onChange={handleBrandChange}
                  >
                    {brands.map((brand) => (
                      // console.log(competitor),
                      <MenuItem key={brand.id} value={brand.id}>
                        {brand.name} - {brand.type}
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
