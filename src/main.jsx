// Importa o StrictMode do React
// Ele ajuda a identificar problemas e más práticas durante o desenvolvimento
import { StrictMode } from "react";

// Importa a função createRoot, usada para iniciar a aplicação React (React 18+)
import { createRoot } from "react-dom/client";

// Importa o BrowserRouter, que permite navegação por rotas (URL) na aplicação
import { BrowserRouter } from "react-router-dom";

// Importa o AppProvider, que é um Contexto Global da aplicação
// Usado para compartilhar estados e funções entre vários componentes
import { AppProvider } from "./contexts/AppContext";

// Importa o componente principal da aplicação
import App from "./App";

// Importa o ficheiro de estilos globais
import "./index.css";

// Cria a raiz da aplicação React e renderiza tudo dentro do elemento com id "root"
createRoot(document.getElementById("root")).render(
  // StrictMode ativa verificações extras em modo de desenvolvimento
  <StrictMode>
    {/* AppProvider envolve toda a aplicação para fornecer o contexto global */}
    <AppProvider>
      {/* BrowserRouter permite o uso de rotas (ex: /login, /home, etc.) */}
      <BrowserRouter>
        {/* App é o componente principal que contém toda a aplicação */}
        <App />
      </BrowserRouter>
    </AppProvider>
  </StrictMode>
);
