import logo from "../../assets/images/logo.png"
import FilterMenu from "./FilterMenu";

function Header({ setSelectedType }) {
    return (
        <header className="fixed w-screen h-[80px] bg-white shadow-sm flex flex-row justify-between items-center px-8 z-50">
            <div className="header-brand flex flex-row items-center justify-center gap-4">
                <img src={logo} alt="" className="h-full w-[120px]" />
            </div>
            <div className="header-actions h-full flex flex-row items-center gap-4">
                <div className="search-bar h-[50%] relative flex flex-row">
                    <input type="text" placeholder="Search a pokemon . . ." className="h-full border border-gray-300 rounded-sm pl-8 pr-2 py-2" />
                    <button className="absolute top-1/2 -translate-y-1/2 left-2 flex items-center justify-center">
                        <i class="fa-solid fa-magnifying-glass"></i>
                    </button>
                </div>
                <FilterMenu onTypeSelected={setSelectedType}/>
            </div>
        </header>
    )
}

export default Header;