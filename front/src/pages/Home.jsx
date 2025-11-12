import { Link, Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useState } from "react";
import { Grid, Paper } from "@mui/material";
import * as React from "react";
import { useTheme } from "@mui/material/styles";
import { LineChart, axisClasses, BarChart } from "@mui/x-charts";
import { FetchData } from "../Services/FetchData";
import { Card, CardContent, CardHeader } from "@mui/material";
import Typography from "@mui/material/Typography";
import { useNavigatorOnLine } from "../Services/OnlineStatus";

export default function HomePage() {
  const theme = useTheme();
  const token = JSON.parse(localStorage.getItem("access_token"));
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [surveyByDate, setSurveyByDate] = useState([]);
  const [surveyByType, setSurveyByType] = useState([]);
  const [surveyBySite, setSurveyBySite] = useState([]);
  const [surveyByBrand, setSurveyByBrand] = useState([]);
  const [maxTypeAmount, setMaxTypeAmount] = useState();
  const [maxDateAmount, setMaxDateAmount] = useState();
  const [maxSiteAmount, setMaxSiteAmount] = useState();
  const [maxBrandAmount, setMaxBrandAmount] = useState();
  const [remaining, setRemaining] = useState(0);
  const [totalSurveys, setTotalSurveys] = useState(0);

  const getMax = (array) => {
    let arrValue = [];
    array.map((item) => arrValue.push(item.value));
    return Math.max(...arrValue);
  };

  useEffect(() => {
    var date = new Date(),
      y = date.getFullYear(),
      m = date.getMonth();
    let start = new Date(y, m, 1).toISOString().split("T")[0];
    let end = new Date(y, m + 1, 0).toISOString().split("T")[0];
    setStartDate(start);
    setEndDate(end);
    //console.log(end);
    let data = { start_date: start, end_date: end };
    FetchData("POST", "/surveys/summary", data, token)
      .then((response) => {
        setSurveyByBrand(response.data.surveys_by_brand);
        setSurveyByDate(response.data.surveys_by_date);
        setSurveyBySite(response.data.surveys_by_site);
        setSurveyByType(response.data.surveys_by_type);
        console.log(response);
        setMaxDateAmount(getMax(response.data.surveys_by_date));
        setMaxTypeAmount(getMax(response.data.surveys_by_type));
        setMaxSiteAmount(getMax(response.data.surveys_by_site));
        setMaxBrandAmount(getMax(response.data.surveys_by_brand));
        setRemaining(response.data.remaining_surveys);
        setTotalSurveys(response.data.total_surveys);

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);
  return (
    <>
      <h1>Inicio</h1>
      {useNavigatorOnLine ? <h2>Conectado</h2> : <h2>Desconectado</h2>}
      <Grid container spacing={3}>
        <Grid item xs={12} md={12} lg={12}>
          <Paper>
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-around",
                flexWrap: "wrap",
              }}
            >
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  justifyContent: "space-around",
                  flexWrap: "wrap",
                }}
              >
                <Card>
                  <CardContent>
                    <Typography
                      sx={{ fontSize: 14 }}
                      color="text.secondary"
                      textAlign={"center"}
                      gutterBottom
                    >
                      Relevamientos realizados
                    </Typography>
                    <Typography
                      variant="h3"
                      component="div"
                      textAlign={"center"}
                    >
                      {totalSurveys}
                    </Typography>
                    <Typography
                      sx={{ mb: 1.5 }}
                      color="text.secondary"
                      textAlign={"center"}
                    >
                      del mes
                    </Typography>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent>
                    <Typography
                      sx={{ fontSize: 14 }}
                      color="text.secondary"
                      textAlign={"center"}
                      gutterBottom
                    >
                      Relevamientos pendientes
                    </Typography>
                    <Typography
                      variant="h3"
                      component="div"
                      textAlign={"center"}
                    >
                      {remaining}
                    </Typography>
                    <Typography
                      sx={{ mb: 1.5 }}
                      color="text.secondary"
                      textAlign={"center"}
                    >
                      del mes
                    </Typography>
                  </CardContent>
                </Card>
              </div>
              <div style={{ width: "400px" }}>
                <BarChart
                  dataset={surveyByType}
                  series={[
                    {
                      dataKey: "value",
                    },
                  ]}
                  width={400}
                  height={290}
                  xAxis={[{ dataKey: "type", scaleType: "band" }]}
                  margin={{ top: 10, bottom: 30, left: 40, right: 10 }}
                />
              </div>
              <div style={{ width: "400px" }}>
                <BarChart
                  dataset={surveyBySite}
                  series={[
                    {
                      dataKey: "value",
                    },
                  ]}
                  width={400}
                  height={290}
                  xAxis={[{ dataKey: "site", scaleType: "band" }]}
                  margin={{ top: 10, bottom: 30, left: 40, right: 10 }}
                />
              </div>
              <div style={{ width: "400px" }}>
                <BarChart
                  dataset={surveyByBrand}
                  series={[
                    {
                      dataKey: "value",
                    },
                  ]}
                  width={400}
                  height={290}
                  xAxis={[{ dataKey: "brand", scaleType: "band" }]}
                  margin={{ top: 10, bottom: 30, left: 40, right: 10 }}
                />
              </div>
              <div style={{ width: "400px" }}>
                <LineChart
                  dataset={surveyByDate}
                  margin={{
                    top: 16,
                    right: 20,
                    left: 70,
                    bottom: 30,
                  }}
                  height={300}
                  width={400}
                  xAxis={[
                    {
                      scaleType: "point",
                      dataKey: "date",
                      tickNumber: 2,
                      tickLabelStyle: theme.typography.body2,
                      colors: ["blue"],
                    },
                  ]}
                  yAxis={[
                    {
                      label: "Relevamientos",
                      labelStyle: {
                        ...theme.typography.body1,
                        fill: theme.palette.text.primary,
                      },
                      tickLabelStyle: theme.typography.body2,
                      max: maxDateAmount,
                      tickNumber: 3,
                    },
                  ]}
                  series={[
                    {
                      dataKey: "value",
                      showMark: false,
                      color: theme.palette.primary.light,
                    },
                  ]}
                  sx={{
                    [`.${axisClasses.root} line`]: {
                      stroke: theme.palette.text.secondary,
                    },
                    [`.${axisClasses.root} text`]: {
                      fill: theme.palette.text.secondary,
                    },
                    [`& .${axisClasses.left} .${axisClasses.label}`]: {
                      transform: "translateX(-25px)",
                    },
                  }}
                />
              </div>
            </div>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
}
