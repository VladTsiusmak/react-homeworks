import {Menu} from "../components/menu/Menu.tsx";
import {Outlet} from "react-router";

export const Layout = () => {
    return(
        <div>
            <Menu/>
            <hr/>
            <Outlet/>
        </div>
    )
}
