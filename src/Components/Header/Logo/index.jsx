const Logo = ({ alt }) => {
    return (
        <div class="flex lg:flex-1">
                <a href="#" class="-m-1.5 p-1.5">
                <span class="sr-only">Your Company</span>
                <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt={alt} class="h-8 w-auto" />
                </a>
        </div>
    )
}

export default Logo;