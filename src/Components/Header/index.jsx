import Generations from "./Generations";
import Logo from "./Logo";

const Header = () => {
    return (
        <div className="bg-gray-500 ">
            <nav class="flex items-center justify-between bg-gray-900 text-white px-6 py-4 shadow-md">
            <Logo alt='Logo'/>
            <Generations title= 'Gen'/>
            </nav>
        </div>
    )
}

export default Header;