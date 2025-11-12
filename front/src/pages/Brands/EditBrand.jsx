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

import IconResolver from "../../components/DashboardLayout/IconResolver";

import { Button } from "@mui/material";

export default function EditBrand() {
  const id = useParams().id;
  const token = JSON.parse(localStorage.getItem("access_token"));

  const brands = JSON.parse(localStorage.getItem("brands"));

  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(null);
  const [brandData, setBrandData] = useState(null);
  const [brandName, setBrandName] = useState("");
  const [brandType, setBrandType] = useState("");
  const [error, setError] = useState(null);
  const handeSumbit = async (e) => {
    e.preventDefault();
    setLoading(true);
    console.log("submit");

    let data = {
      name: brandName,
      type: brandType,
    };
    let response = null;
    if (id !== undefined) {
      response = await FetchData("PUT", `/brands/${id}`, data, token);
    } else {
      response = await FetchData("POST", `/brands`, data, token);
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
      await LocalData.fetchBrands(token);
      setBrandData(data);
      setSuccess(true);
      setLoading(false);
    }
  };
  const handleNameChange = (e) => {
    setBrandName(e.target.value);
  };
  const handleTypeChange = (e) => {
    setBrandType(e.target.value);
  };

  useEffect(() => {
    if (id !== undefined) {
      let filtered = brands.filter((brand) => brand.id == id)[0];
      console.log(filtered);
      setBrandData(filtered);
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
                <FormControl
                  key={id !== undefined ? brands.id + brands.name : "new"}
                  fullWidth
                  style={{ marginTop: "10px" }}
                >
                  <TextField
                    label="Nombre"
                    autoComplete="off"
                    defaultValue={id !== undefined ? brands.name : ""}
                    value={brandName}
                    onChange={handleNameChange}
                  />
                </FormControl>
                <FormControl style={{ marginTop: "10px" }} fullWidth>
                  <InputLabel id="c-select-label">Tipo</InputLabel>
                  <Select
                    labelId="brand-select-label"
                    id="brandid"
                    defaultValue={id !== undefined ? brands.type : ""}
                    value={brandType}
                    label="Estación"
                    onChange={handleTypeChange}
                  >
                    <MenuItem key="1" value={"PETROLERA"}>
                      PETROLERA
                    </MenuItem>
                    <MenuItem key="2" value={"CAFETERÍA"}>
                      CAFETERÍA
                    </MenuItem>
                    <MenuItem key="3" value={"RESTAURANT"}>
                      RESTAURANT
                    </MenuItem>
                    <MenuItem key="4" value={"KIOSCO"}>
                      KIOSCO
                    </MenuItem>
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
