import React from "react";
import { ConfigProvider } from "antd";
import BuilderPage from "./pages/BuilderPage";
import "./App.css";


function App() {
  return (
    <ConfigProvider>
      <BuilderPage />
    </ConfigProvider>
  );
}

export default App;
