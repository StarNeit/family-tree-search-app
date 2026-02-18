import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { Layout } from "./components/Layout";
import { DocumentTitle } from "./components/DocumentTitle";
import { FamilyTreeViewerPage } from "./pages/FamilyTreeViewerPage";
import { RootAscendantPage } from "./pages/RootAscendantPage";

function App() {
  return (
    <BrowserRouter>
      <DocumentTitle />
      <Toaster position="bottom-right" richColors closeButton duration={3000} />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<FamilyTreeViewerPage />} />
          <Route path="root-ascendant" element={<RootAscendantPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
