import Generations from "./Generations";
import Logo from "./Logo";

const Header = () => {
    return (
        <div className="bg-gray-500">
            <nav aria-label="Global" class="flex items-center justify-between p-6 lg:px-8">
            <Logo alt='Logo'/>
            <Generations title= 'Gen'/>
            </nav>
        </div>
    )
}

export default Header;