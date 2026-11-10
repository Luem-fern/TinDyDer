import { Navigate, Route, Routes } from "react-router-dom";
import { RutaProtegida } from "./components/RutaProtegida";
import { RUTA_LOGIN, RUTA_MESAS } from "./constants/reglas";
import { CrearMesaPage } from "./pages/CrearMesaPage";
import { EditarMesaPage } from "./pages/EditarMesaPage";
import { LoginPage } from "./pages/LoginPage";
import { MesasPage } from "./pages/MesasPage";
import { RegistroPage } from "./pages/RegistroPage";

export default function App() {
  return (
    <main className="contenedor-app">
      <Routes>
        <Route path={RUTA_LOGIN} element={<LoginPage />} />
        <Route path="/registro" element={<RegistroPage />} />
        <Route
          path={RUTA_MESAS}
          element={
            <RutaProtegida>
              <MesasPage />
            </RutaProtegida>
          }
        />
        <Route
          path="/mesas/nueva"
          element={
            <RutaProtegida>
              <CrearMesaPage />
            </RutaProtegida>
          }
        />
        <Route
          path="/mesas/:idMesa/editar"
          element={
            <RutaProtegida>
              <EditarMesaPage />
            </RutaProtegida>
          }
        />
        <Route path="*" element={<Navigate to={RUTA_LOGIN} replace />} />
      </Routes>
    </main>
  );
}
