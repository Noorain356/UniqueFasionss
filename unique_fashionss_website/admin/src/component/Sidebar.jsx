
import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"

function Sidebar() {

    const navigate = useNavigate()
    const location = useLocation()

    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

    const menuItems = [
        { name: "Add Items", icon: "＋", link: "/add" },
        { name: "List Items", icon: "▤", link: "/list" },
        { name: "View Orders", icon: "◷", link: "/orders" }
    ]

    return (
        <>
         <aside
    className={`
        sticky top-[72px] md:top-[90px]
        h-[calc(100vh-72px)] md:h-[calc(100vh-90px)]
        self-start shrink-0 z-50
        bg-[#0A2119] border-r border-[#294638]
        transition-all duration-300
        ${isMobileSidebarOpen ? "w-[245px]" : "w-[64px] sm:w-[80px]"}
        ${isSidebarOpen ? "md:w-[245px]" : "md:w-[80px]"}
        flex flex-col px-2 sm:px-3 py-4 md:py-5
    `}
>

                {/* STORE MANAGEMENT */}

                {(isMobileSidebarOpen || isSidebarOpen) && (
                    <p className={`
                        text-xs tracking-[2px] uppercase
                        text-[#8FA397] px-3 mb-5 whitespace-nowrap
                        ${isMobileSidebarOpen ? "block" : "hidden"}
                        ${isSidebarOpen ? "md:block" : "md:hidden"}
                    `}>
                        Store Management
                    </p>
                )}

                {/* MOBILE TOGGLE */}

                <button
                    type="button"
                    onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                    className="flex md:hidden items-center justify-center mb-6
                    text-[#C9A227] hover:text-white text-2xl"
                >
                    {isMobileSidebarOpen ? "←" : "→"}
                </button>

                {/* DESKTOP TOGGLE */}

                <button
                    type="button"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className={`hidden md:flex items-center mb-6
                    text-[#C9A227] hover:text-white text-2xl
                    transition-all
                    ${isSidebarOpen ? "justify-end px-3" : "justify-center"}`}
                >
                    {isSidebarOpen ? "←" : "→"}
                </button>

                {/* NAVIGATION */}

                <nav className="flex flex-col gap-3">

                    {menuItems.map((item) => {

                        const isActive = location.pathname === item.link

                        return (
                            <button
                                key={item.name}
                                type="button"
                                onClick={() => {
                                    navigate(item.link)
                                    setIsMobileSidebarOpen(false)
                                }}
                                title={
                                    !(isMobileSidebarOpen || isSidebarOpen)
                                        ? item.name
                                        : ""
                                }
                                className={`
                                    flex items-center gap-4 rounded-xl
                                    px-3 py-4 transition-all duration-200
                                    cursor-pointer w-full text-left

                                    ${isMobileSidebarOpen
                                        ? "justify-start"
                                        : "justify-center"}

                                    ${isSidebarOpen
                                        ? "md:justify-start"
                                        : "md:justify-center"}

                                    ${isActive
                                        ? "bg-[#173C2B] text-[#C9A227]"
                                        : "text-[#C6D0C8] hover:bg-[#173C2B] hover:text-[#C9A227]"
                                    }
                                `}
                            >

                                <span className="text-2xl min-w-[25px] text-center">
                                    {item.icon}
                                </span>

                                {(isMobileSidebarOpen || isSidebarOpen) && (
                                    <span className={`
                                        text-base whitespace-nowrap
                                        ${isMobileSidebarOpen ? "block" : "hidden"}
                                        ${isSidebarOpen ? "md:inline" : "md:hidden"}
                                    `}>
                                        {item.name}
                                    </span>
                                )}

                            </button>
                        )
                    })}

                </nav>

                {/* BOTTOM BRANDING */}

                <div className="mt-auto border-t border-[#294638] pt-5 px-2">

                    {(isMobileSidebarOpen || isSidebarOpen) && (
                        <div className={`
                            ${isMobileSidebarOpen ? "block" : "hidden"}
                            ${isSidebarOpen ? "md:block" : "md:hidden"}
                        `}>

                            <h3 className="text-base font-semibold text-[#E2BD4C]">
                                UniqueFashionss
                            </h3>

                            <p className="text-sm text-[#8FA397] mt-2">
                                Store Admin
                            </p>

                        </div>
                    )}

                </div>

            </aside>

            {/* SIDEBAR WIDTH CONTROLLER */}

            <style>
                {`
                    .sidebar-spacer {
                        margin-left: 80px;
                    }
                `}
            </style>

        </>
    )
}

export default Sidebar