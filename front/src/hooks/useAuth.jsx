import { createContext, useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useLocalStorage } from "./useLocalStorage";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage("user", null);
  const [access_token, setAccess_token] = useLocalStorage("access_token", null);
  const [id, setId] = useLocalStorage("id", null);
  const [first_name, setFirst_name] = useLocalStorage("first_name", null);
  const [last_name, setLast_name] = useLocalStorage("last_name", null);
  const [email, setEmail] = useLocalStorage("email", null);

  const navigate = useNavigate();

  // call this function when you want to authenticate the user
  const login = async (data, permisions) => {
    console.log(data);
    data = data.data;
    setUser(data.username);
    setAccess_token(data.access_token);
    setId(data.id);
    setFirst_name(data.first_name);
    setLast_name(data.last_name);
    setEmail(data.email);
  };

  // call this function to sign out logged in user
  const logout = () => {
    setUser(null);
    localStorage.clear();
    window.location.reload();
    navigate("/", { replace: true });
  };

  const value = useMemo(
    () => ({
      user,
      access_token,
      id,
      first_name,
      last_name,
      email,
      login,
      logout,
    }),
    [user]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
