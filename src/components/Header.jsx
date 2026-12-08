import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { IoMoon, IoMoonOutline } from "react-icons/io5";

const Header = () => {
    const { theme, setTheme } = useContext(ThemeContext);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    return (
        <header className='flex h-20 items-center justify-between px-5 shadow-md bg-white dark:bg-dark-blue md:px-10 lg:px-20'>
            <h1 
                className='font-nunito font-extrabold text-xl md:text-2xl dark:text-white'>
                    Where in the world?
            </h1>
            <button 
                onClick={toggleTheme}
                className='dark:text-white flex items-center justify-between gap-2 text-sm md:text-base'
            >
                {theme === 'light' ?  <IoMoon />: <IoMoonOutline />} Dark Mode
            </button>
        </header>
    )
}

export default Header
