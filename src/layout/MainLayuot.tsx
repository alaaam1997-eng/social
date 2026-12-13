import Navbar from "@/components/Navbar/Navbar";
import { Outlet } from "react-router-dom";

export default function MainLayuot(){
    return<>
    <Navbar/>
    <Outlet/>
    </>

}