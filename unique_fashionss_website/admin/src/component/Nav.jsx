import { useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"
import { authDataContext } from "../context/AuthContext"
import { useContext } from "react"
import { adminDataContext } from "../context/AdminContext"
import axios from "axios"

function Nav() {
    let navigate = useNavigate()
    let { serverUrl } = useContext(authDataContext)
    let { getAdmin } = useContext(adminDataContext)

    const logOut = async () => {
        try {
            const result = await axios.post(
                serverUrl + "/api/auth/logout",
                {},
                { withCredentials: true }
            )

            console.log(result.data)
            getAdmin()
            navigate("/login")

        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="w-full h-[72px] md:h-[90px] bg-[#FCFBF4] z-50 fixed top-0 left-0 flex items-center justify-between gap-2 px-3 sm:px-5 md:px-[30px] shadow-md shadow-[#D6B56D]">

            {/* LOGO AND BRAND NAME */}
            <div
                className="flex flex-1 min-w-0 items-center justify-start gap-2 sm:gap-3 cursor-pointer"
                onClick={() => navigate("/")}
            >
                <img
                    src={logo}
                    alt="Unique Fashionss"
                    className="w-[45px] sm:w-[65px] md:w-[90px] shrink-0"
                />

                <h1 className="text-base sm:text-2xl md:text-[35px] truncate text-[#C9A227] font-[Poppins] font-semibold">
                    UniqueFashionss
                </h1>
            </div>

            {/* LOGOUT BUTTON */}
            <button
                className="shrink-0 text-xs sm:text-sm md:text-[15px] hover:border-[2px] border-[#C9A227] cursor-pointer bg-[#1A4331] py-2 sm:py-[10px] px-3 sm:px-5 rounded-xl sm:rounded-2xl text-white"
                onClick={logOut}
            >
                LogOut
            </button>

        </div>
    )
}

export default Nav