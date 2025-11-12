import "./App.css";

import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";
import { HomeLayout } from "./components/HomeLayout";
import SignIn from "./pages/SignIn";
import { ProfilePage } from "./pages/Profile";

import { SurveysList } from "./pages/Surveys/SurveysList";
import { SurveyDetails } from "./pages/Surveys/SurveyDetails";
import Dashboard from "./components/DashboardLayout/Dashboard";
import NotFound from "./pages/NotFound";
import NewSurvey from "./pages/Surveys/NewSurvey";
import SettingsPage from "./pages/Settings";
import Competitors from "./pages/Competitors/Competitors";
import EditCompetitor from "./pages/Competitors/EditCompetitor";
import Brands from "./pages/Brands/Brands";
import EditBrand from "./pages/Brands/EditBrand";
import Sites from "./pages/Sites/Sites";
import EditSite from "./pages/Sites/EditSite";
import Articles from "./pages/Articles/Articles";
import EditArticle from "./pages/Articles/EditArticle";
import HomePage from "./pages/Home";
import BrandsArticle from "./pages/BrandArticle/BrandArticle";
import EditBrandArticle from "./pages/BrandArticle/EditBrandArticle";
import User from "./pages/User/User";
import Permission from "./pages/Permission/Permission";
import PermissionEdit from "./pages/Permission/PermissionEdit";

import Offline from "./components/Offline.jsx";

export default function App() {
  return (
    <Offline>
      <AuthProvider>
        <Routes>
          <Route element={<HomeLayout />}>
            <Route path="/" element={<SignIn />} />
            <Route path="/login" element={<SignIn />} />
          </Route>
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="" element={<HomePage />} />
            <Route path="profile" element={<ProfilePage title="Perfil" />} />
            <Route path="surveydetails/:id" element={<SurveyDetails />} />
            <Route path="surveys" element={<SurveysList />} />
            <Route path="surveys/new" element={<NewSurvey />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="competitors" element={<Competitors />} />
            <Route path="competitors/edit" element={<EditCompetitor />} />
            <Route path="competitors/edit/:id" element={<EditCompetitor />} />
            <Route path="sites" element={<Sites />} />
            <Route path="sites/edit" element={<EditSite />} />
            <Route path="sites/edit/:id" element={<EditSite />} />
            <Route path="articles" element={<Articles />} />
            <Route path="articles/edit" element={<EditArticle />} />
            <Route path="articles/edit/:id" element={<EditArticle />} />
            <Route path="brands" element={<Brands />} />
            <Route path="brands/edit" element={<EditBrand />} />
            <Route path="brands/edit/:id" element={<EditBrand />} />
            <Route path="brand-article" element={<BrandsArticle />} />
            <Route
              path="brand-article/edit/:id"
              element={<EditBrandArticle />}
            />
            <Route path="user" element={<User />} />
            <Route path="permission" element={<Permission />} />
            <Route path="permission/edit/:id" element={<PermissionEdit />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </AuthProvider>
    </Offline>
  );
}
