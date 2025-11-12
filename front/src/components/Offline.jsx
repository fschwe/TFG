import { useEffect, useState } from "react";
import Alert from "@mui/material/Alert";
export default function Offline({ children }) {
  const [isOnline, setIsOnline] = useState(true);
  const [show, setShow] = useState(false);
  useEffect(() => {
    window.addEventListener("online", () => {
      setIsOnline(true);
      setShow(false);
    });
    window.addEventListener("offline", () => {
      setIsOnline(false);
      setShow(true);
    });
  }, []);

  return (
    <>
      {!isOnline ? (
        <Alert
          style={{
            position: "fixed",
            zIndex: 1500,
            left: "20%",
            top: "20px",
            width: "60%",
          }}
          variant="filled"
          severity="warning"
        >
          Estas actualmente trabajando sin conexión a internet. Los cambios que
          hagan se actualizarán una vez se reestabezca la conectividad.
        </Alert>
      ) : (
        ""
      )}
      {children}
    </>
  );
}
