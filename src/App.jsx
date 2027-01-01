import { createBrowserRouter, RouterProvider } from "react-router";
import RootLayout from "./Layouts/RootLayout";
import HomePage from "./Page/HomePage";
import FleetPage from "./Page/FleetPage";
import TcoPage from "./Page/TcoPage";
import QuotePage from "./Page/QuotePage";
import ContactPage from "./Page/ContactPage";
import NotFoundPage from "./Page/NotFound";
import PrivacyPolicy from "./Page/PrivacyPolicy";
import BillingPage from "./Page/BillingPage";

// Built ONCE outside App() so React never recreates the router on re-render
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "fleetpage", element: <FleetPage /> },
      { path: "tco", element: <TcoPage /> },
      { path: "quote", element: <QuotePage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "privacypolicy", element: <PrivacyPolicy /> },
      { path: "billing", element: <BillingPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
