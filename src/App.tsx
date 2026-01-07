import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import Header from "./components/Header";
import SlidesPanel from "./components/SlidesPanel";
import Workspace from "./components/Workspace";
import Toolbar from "./components/Toolbar";
import ConsolePanel from "./components/ConsolePanel";
import { usePresentation } from "./hooks/usePresentation";

import "./App.css";

const AppContent: React.FC = () => {
  const {
    consoleEntries,
    clearConsole,
  } = usePresentation();

  return (
      <div className="app-container">
        {}
        <Header />
        <div className="main-content">
          <SlidesPanel />
          <div className="workspace-section">
            <Workspace />
            <Toolbar />
          </div>
          <ConsolePanel entries={consoleEntries} onClear={clearConsole} />
        </div>
      </div>
  );
};

const App: React.FC = () => {
  return (
      <Provider store={store}>
        <AppContent />
      </Provider>
  );
};

export default App;