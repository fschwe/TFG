import { GetData } from "../Services/FetchData";

function getToken() {
  localStorage.setItem("last_updated", new Date());
  return JSON.parse(localStorage.getItem("token"));
}

export async function fetchSites(token = null) {
  const response = await GetData("GET", "/sites", !token ? getToken() : token);
  localStorage.setItem("sites", JSON.stringify(response.data));
}
export async function fetchBrands(token) {
  if (!token) {
    token = getToken();
  }
  const response = await GetData("GET", "/brands", !token ? getToken() : token);
  localStorage.setItem("brands", JSON.stringify(response.data));
}

export async function fetchCompetitors(token = null) {
  if (!token) {
    token = getToken();
  }
  const response = await GetData(
    "GET",
    "/competitors",
    !token ? getToken() : token
  );
  localStorage.setItem("competitors", JSON.stringify(response.data));
}

export async function fetchBrandHasArticles(token = null) {
  const response = await GetData(
    "GET",
    "/brandhasarticle",
    !token ? getToken() : token
  );
  console.log(response.data);
  localStorage.setItem("brand_has_article", JSON.stringify(response.data));
}

export async function fetchArticles(token = null) {
  const response = await GetData(
    "GET",
    "/articles",
    !token ? getToken() : token
  );
  localStorage.setItem("articles", JSON.stringify(response.data));
}

export async function fetchPermissions(token = null) {
  const response = await GetData(
    "GET",
    "/userpermissions",
    !token ? getToken() : token
  );
  localStorage.setItem("user_permissions", JSON.stringify(response.data));
  return response.data;
}
