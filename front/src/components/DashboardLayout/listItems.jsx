import * as React from "react";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ListSubheader from "@mui/material/ListSubheader";

import { Link } from "react-router-dom";

import IconResolver from "./IconResolver";

import { messages } from "./Messages";

const size = "large";

export const mainListItems = (
  <React.Fragment>
    <Link to="/dashboard">
      <ListItemButton>
        <ListItemIcon>
          <IconResolver iconName={"Dashboard"} fontSize={size} />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
      </ListItemButton>
    </Link>
    <Link to="/dashboard/surveys/new">
      <ListItemButton>
        <ListItemIcon>
          <IconResolver iconName={"Add"} fontSize={size} />
        </ListItemIcon>
        <ListItemText primary="Nuevo relevamiento" />
      </ListItemButton>
    </Link>
  </React.Fragment>
);

export default function SecondaryListItems() {
  let userAccess = [];
  const userPermissions =
    JSON.parse(localStorage.getItem("user_permissions")) !== undefined
      ? JSON.parse(localStorage.getItem("user_permissions"))
      : null;
  if (userPermissions === null) {
    localStorage.clear();
    window.location.reload();
  }
  userPermissions.forEach((element) => {
    userAccess.push(element.split(" ").pop());
  });
  const uniqueAccess = Array.from(new Set(userAccess));

  return (
    <React.Fragment>
      <ListSubheader component="div" inset>
        Accesos
      </ListSubheader>

      {uniqueAccess ? (
        uniqueAccess.map((element) => {
          if (messages.es.listItems[element].visibility != false) {
            return (
              <Link to={"/dashboard/" + element} key={"link" + element}>
                <ListItemButton key={"button" + element}>
                  <ListItemIcon key={"icon" + element}>
                    {messages.es.listItems[element] && (
                      <IconResolver
                        iconName={messages.es.listItems[element].icon}
                        fontSize={size}
                      />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      messages.es.listItems[element]
                        ? messages.es.listItems[element].text
                        : element
                    }
                    key={"text" + element}
                  />
                </ListItemButton>
              </Link>
            );
          }
        })
      ) : (
        <></>
      )}
      <ListSubheader component="div" inset>
        Configuraciones
      </ListSubheader>
      <Link to="/dashboard/settings">
        <ListItemButton>
          <ListItemIcon>
            <ListItemIcon>
              <IconResolver iconName={"Settings"} fontSize={size} />
            </ListItemIcon>
          </ListItemIcon>
          <ListItemText primary="Ajustes" />
        </ListItemButton>
      </Link>
      <Link to="/dashboard/profile">
        <ListItemButton>
          <ListItemIcon>
            <IconResolver iconName={"People"} fontSize={size} />
          </ListItemIcon>
          <ListItemText primary="Perfil" />
        </ListItemButton>
      </Link>
    </React.Fragment>
  );
}
