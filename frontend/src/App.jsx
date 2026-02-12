import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./common/Layout";
import Home from "./pages/Home";
import Pg from "./pages/Pg";
import Rooms from "./pages/Rooms";
import Food from "./pages/Food";
import Contactus from "./pages/Contactus";
import Aboutus from "./pages/Aboutus";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import PgDetails from "./pages/PgDetails";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import ErrorBoundary from "./common/ErrorBoundary";

//  pg details

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/Pg", element: <Pg /> },
      { path: "/pg/:id", element: <PgDetails /> },
      { path: "/Rooms", element: <Rooms /> },
      { path: "/Food", element: <Food /> },
      { path: "/Contactus", element: <Contactus /> },
      { path: "/Aboutus", element: <Aboutus /> },
      { path: "/signin", element: <Signin /> },
      { path: "/signup", element: <Signup /> },
      { path: "/my-bookings", element: <MyBookings /> },
      { path: "/admin", element: <AdminDashboard /> },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
