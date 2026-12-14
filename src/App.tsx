import { RouterProvider } from "react-router-dom";
import routs from "./routingConfig";
import AuthContextProvider from "./context/AuthContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import HomeTesting from "./ComponentTesting/HomeTesting";
// import AboutTesting from "./ComponentTesting/AboutTesting";
// import CounterContextProvider from "./context/CounterContext";
const queryClient = new QueryClient()
export default function App() {
  return (
    <>
    <QueryClientProvider client={queryClient}>

    <AuthContextProvider>
      <RouterProvider router={routs}/>
    </AuthContextProvider>
    </QueryClientProvider>
      {/* <CounterContextProvider>

      <HomeTesting/>
      <AboutTesting/>
      </CounterContextProvider> */}
    </>
  )
}
