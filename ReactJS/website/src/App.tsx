import { BrowserRouter, Routes, Route } from "react-router-dom";
import Configuration from "./pages/config";
import Dashboard from "./pages/dashboard";
import Layout from "./layout/layout";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/config" element={<Configuration />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
