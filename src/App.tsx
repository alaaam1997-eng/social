import { RouterProvider } from "react-router-dom";
import routs from "./routingConfig";
import AuthContextProvider from "./context/AuthContext";
// import HomeTesting from "./ComponentTesting/HomeTesting";
// import AboutTesting from "./ComponentTesting/AboutTesting";
// import CounterContextProvider from "./context/CounterContext";

export default function App() {
  return (
    <>
    <AuthContextProvider>
      <RouterProvider router={routs}/>
    </AuthContextProvider>
      {/* <CounterContextProvider>

      <HomeTesting/>
      <AboutTesting/>
      </CounterContextProvider> */}
    </>
  )
}
