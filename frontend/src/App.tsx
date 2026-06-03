import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Upload from "./pages/Upload/Upload";
import { UploadStore } from "./pages/Upload/upload_presenter";
import DataVisualization from "./pages/DataVisualization/DataVisualization";
import CategoryManagement from "./pages/CategoryManagement/CategoryManagement";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<RootLayout />}>
      <Route index element={<Dashboard />} />
      <Route path="upload" element={<Upload store={new UploadStore()}/>} />
      <Route path="visualize" element={<DataVisualization />} />
      <Route path="categories" element={<CategoryManagement />} />
    </Route>,
  ),
);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
