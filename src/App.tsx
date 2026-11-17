import { Navigate, Route, Routes } from "react-router-dom";
import { RutaProtegida } from "./components/RutaProtegida";
import { RUTA_LOGIN, RUTA_MESAS } from "./constants/reglas";
import { CrearMesaPage } from "./pages/CrearMesaPage";
import { EditarMesaPage } from "./pages/EditarMesaPage";
import { LoginPage } from "./pages/LoginPage";
import { MesasPage } from "./pages/MesasPage";
import { RegistroPage } from "./pages/RegistroPage";
import { RecuperarContrasenaPage } from "./pages/RecuperarContrasenaPage";
import { NuevaContrasenaPage } from "./pages/NuevaContrasenaPage";
import { RecuperarIdPage } from "./pages/RecuperarIdPage";
import { MesaDetallePage } from "./pages/MesaDetallePage";
import { FavoritosPage } from "./pages/FavoritosPage";
import { LibrosPage } from "./pages/LibrosPage";
import PerfilPage from "./perfil/pages/PerfilPage";
import { MisMesasPage } from "./pages/MisMesasPage";

export default function App() {
  return (
    <main className="contenedor-app">
      <Routes>
        <Route path="/perfil" element={<RutaProtegida><PerfilPage /></RutaProtegida>} />
        <Route path="/mis-mesas" element={<RutaProtegida><MisMesasPage /></RutaProtegida>} />
        <Route path="/mesas/:idMesa" element={<RutaProtegida> <MesaDetallePage /> </RutaProtegida>} />
        <Route path="/favoritos" element={<RutaProtegida> <FavoritosPage /> </RutaProtegida>} />
        <Route path="/libros" element={<RutaProtegida><LibrosPage /></RutaProtegida>} />
        <Route path="/recuperar/contrasena" element={<RecuperarContrasenaPage />} />
        <Route path="/nueva-contrasena" element={<NuevaContrasenaPage />} />
        <Route path="/recuperar/id" element={<RecuperarIdPage />} />
        <Route path={RUTA_LOGIN} element={<LoginPage />} />
        <Route path="/registro" element={<RegistroPage />} />
        <Route path={RUTA_MESAS} element={<RutaProtegida> <MesasPage /> </RutaProtegida> } />
        <Route path="/mesas/nueva" element={<RutaProtegida> <CrearMesaPage /> </RutaProtegida> } />
        <Route path="/mesas/:idMesa/editar" element={<RutaProtegida> <EditarMesaPage /> </RutaProtegida> } />
        <Route path="*" element={<Navigate to={RUTA_LOGIN} replace />} />
      </Routes>
    </main>
  );
}
