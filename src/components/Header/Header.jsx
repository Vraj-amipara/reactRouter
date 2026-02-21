import React from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header() {
    const navItems = [
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
        { to: '/github', label: 'GitHub' },
    ];

    const navLinkClasses = ({ isActive }) =>
        `block py-2 pr-4 pl-3 rounded-md border-b border-gray-100 transition-transform duration-200 active:scale-95 lg:border-0 lg:p-0 ${
            isActive ? 'text-orange-700' : 'text-gray-700'
        }`;

    const navLabelClasses = (isActive) =>
        `relative inline-flex py-2 transition-colors duration-300 ${
            isActive ? 'text-orange-700' : 'hover:text-orange-600'
        } after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-orange-600 after:transition-all after:duration-300 ${
            isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
        }`;

    return (
        <header className="shadow sticky z-50 top-0">
            <nav className="bg-white border-gray-200 px-4 lg:px-6 py-2.5">
                <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                    <Link to="/" className="flex items-center">
                        <img
                            src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
                            className="mr-3 h-12"
                            alt="Logo"
                        />
                    </Link>
                    <div className="flex items-center lg:order-2">
                        <Link
                            to="/login"
                            className="text-gray-800 hover:bg-gray-50 focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none transition-all duration-200 active:scale-95"
                        >
                            Log in
                        </Link>
                        <Link
                            to="/get-started"
                            className="text-white bg-orange-700 hover:bg-orange-800 focus:ring-4 focus:ring-orange-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 focus:outline-none transition-all duration-200 active:scale-95"
                        >
                            Get started
                        </Link>
                    </div>
                    <div
                        className="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1"
                        id="mobile-menu-2"
                    >
                        <ul className="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                            {navItems.map((item, index) => (
                                <li
                                    key={item.to}
                                    className="nav-item-enter"
                                    style={{ animationDelay: `${index * 90}ms` }}
                                >
                                    <NavLink to={item.to} className={navLinkClasses}>
                                        {({ isActive }) => (
                                            <span className={navLabelClasses(isActive)}>
                                                {item.label}
                                            </span>
                                        )}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}
