import "./services/interceptors";

import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";

import { ThemeProvider } from "./components/theme-provider";
import { UsuarioProvider } from "./contexts/usuario-context";
import { AppRoutes } from "./routes";

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <UsuarioProvider>
          <AppRoutes />
          <Toaster position="top-center" />
        </UsuarioProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
