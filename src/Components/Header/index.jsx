import Generations from "./Generations";
import Logo from "./Logo";

const Header = () => {
    return (
        <div>
            <nav class="flex items-center justify-between backdrop-blur-md bg-white/10 text-white px-8 py-3 border-b border-white/20">
            <Logo alt='Logo'/>
            <Generations title= 'Gen'/>
            </nav>
        </div>
    )
}

export default Header;