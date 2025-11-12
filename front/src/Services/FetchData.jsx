export function FetchData(type, url, userData, token = null) {
  let BaseURL = import.meta.env.VITE_API_ENDPONIT;
  console.log(BaseURL + url);
  //TODO #1 show on screen 500 error
  return new Promise((resolve, reject) => {
    fetch(BaseURL + url, {
      method: type,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json; charset=utf-8",
        method: type,
        Authorization: token ? `Bearer ${token}` : null,
      },
      body: JSON.stringify(userData),
    })
      .then((response) => {
        if (response.status == 401) {
          localStorage.clear();
          window.location.href = "/";
        }
        response.json().then((res) => {
          resolve(res);
        });
      })
      .catch((error) => {
        reject(error);
        //console.log(error);
      });
  });
}
export function GetData(type, url, token) {
  let BaseURL = import.meta.env.VITE_API_ENDPONIT;
  console.log(BaseURL + url);
  return new Promise((resolve, reject) => {
    fetch(BaseURL + url, {
      method: type,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json; charset=utf-8",
        method: type,
        Authorization: token ? `Bearer ${token}` : null,
      },
    })
      .then((response) => {
        if (response.status == 401) {
          localStorage.clear();
          window.location.href = "/";
        }
        response.json().then((res) => {
          console.log(res);
          if (res.Respuesta == 3) {
            localStorage.clear();
            window.location.href = "/";
          }
          resolve(res);
        });
      })
      .catch((error) => {
        console.log(error);
        reject(error);
      });
  });
}
