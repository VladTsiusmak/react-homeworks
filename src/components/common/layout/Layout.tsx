import {Menu} from "../menu/Menu.tsx";
import {Outlet} from "react-router";

export const Layout = () => {
    return(
        <div className="min-h-screen flex flex-col bg-gray-100">
            {/* Навігація */}
            <Menu/>

            {/* Контент */}
            <main className="flex-1 container mx-auto p-6">
            <Outlet/>
            </main>

            {/* Футер */}
            <footer className="bg-gray-800 text-gray-300 text-center py-4 text-sm">
            </footer>
        </div>
    )
}
