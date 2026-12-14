import Nav from "./Nav"
import Sidebar from "./Sidebar"

function AdminLayout({ children }) {

    return (
        <div className="min-h-screen w-full bg-[#071A14] text-white">

            <Nav />

            <div className="flex w-full pt-[90px]">

                <Sidebar />

                <main className="
                    flex-1 min-w-0
                    px-3 sm:px-5 md:px-8 lg:px-10
                    py-8
                    transition-all duration-300
                ">
                    {children}
                </main>

            </div>

        </div>
    )
}

export default AdminLayout