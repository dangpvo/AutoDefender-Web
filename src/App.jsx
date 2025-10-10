import React from "react";
import HomePg from "./pages/home/HomePg";
import Home3D from "./pages/home3D/Home3D";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import { Route, Routes } from "react-router-dom";
import NotFoundPg from "./pages/notFoundPg/NotFoundPg";
import Login from "./pages/login/Login";
import DefaultPg from "./pages/DefaultPg";
import BlankPg from "./pages/BlankPg";
import ForgotPassword from "./pages/forgotPassword/ForgotPassword";
import PrivateRoute from "./routes/PrivateRoute";
import InCarPg from "./pages/incar/InCarPg";

const App = () => {
  const defaultPages = [
    {
      path: "/",
      component: <HomePg />,
    },
    {
      path: "/3d",
      component: <Home3D />,
    },
    {
      path: "/in-car",
      component: <InCarPg />,
    },
  ];

  const blankPages = [
    {
      path: "/login",
      component: <Login />,
    },
    {
      path: "/forgot-password",
      component: <ForgotPassword />,
    },
  ];

  return (
    <>
      <Routes>
        {defaultPages.map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={
              <PrivateRoute>
                <DefaultPg>{item.component}</DefaultPg>
              </PrivateRoute>
            }
          ></Route>
        ))}

        {blankPages.map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={<BlankPg>{item.component}</BlankPg>}
          ></Route>
        ))}

        <Route path="*" element={<NotFoundPg />}></Route>
      </Routes>
    </>
  );
};

export default App;
