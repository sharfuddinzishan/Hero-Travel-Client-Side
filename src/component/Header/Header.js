import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import useAuth from '../../Hooks/useAuth';
import './Header.css';

const Header = () => {
    // Retrieved firebase methos, state from custom hook
    const { user, isAdmin, logOut } = useAuth();
    // Mobile menu link click hole menu bondho hobe
    const closeMenu = () => document.getElementById('navbarSupportedContent')?.classList.remove('show');
    return (
        <>
            <header>
                <nav className="navbar navbar-light navbar-expand-lg" data-navbar-on-scroll="data-navbar-on-scroll">
                    <div className="container-fluid">
                        <Link className="navbar-brand" to="/">
                            <img className="img-fluid" style={{ height: "50px" }} src="/images/logo.png" alt="Hero Travel" />
                        </Link>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                            data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                            aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0" onClick={closeMenu}>
                                <li className="nav-item ">
                                    <Link className="nav-link" to="/">Home</Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/packages">Tour Packages</Link>
                                </li>
                                {
                                    !user?.email &&
                                    <>
                                        <li className="nav-item">
                                            <NavLink className="nav-link" to="/login">Login</NavLink>
                                        </li>
                                        <li className="nav-item">
                                            <NavLink className="nav-link"
                                                to="/register"
                                                style={({ isActive }) => isActive ? {
                                                    fontWeight: "bold",
                                                    color: "#636"
                                                } : undefined}>
                                                Register
                                            </NavLink>
                                        </li>
                                    </>
                                }
                                {
                                    user?.email ?
                                        <>
                                            <li className="nav-item">
                                                <NavLink className="nav-link"
                                                    to="/booking"
                                                    style={({ isActive }) => isActive ? {
                                                        fontWeight: "bold",
                                                        color: "#636"
                                                    } : undefined}>
                                                    Booking Tour
                                                </NavLink>
                                            </li>
                                            <li className="nav-item">
                                                <NavLink className="nav-link"
                                                    to="/user/tours"
                                                    style={({ isActive }) => isActive ? {
                                                        fontWeight: "bold",
                                                        color: "#636"
                                                    } : undefined}>
                                                    My Tours
                                                </NavLink>
                                            </li>
                                            {isAdmin && <li className="nav-item dropdown">
                                                <button className="btn btn-sm btn-primary nav-link dropdown-toggle" id="navbarDarkDropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                                                    Admin
                                                </button>
                                                <ul className="dropdown-menu " aria-labelledby="navbarDarkDropdownMenuLink">
                                                    <li className="dropdown-item">
                                                        <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
                                                    </li>
                                                    <li className="dropdown-item">
                                                        <NavLink className="nav-link"
                                                            to="/admin/add/tourpackage"
                                                            style={({ isActive }) => isActive ? {
                                                                fontWeight: "bold",
                                                                color: "#636"
                                                            } : undefined}>
                                                            Add Package
                                                        </NavLink>
                                                    </li>
                                                    <li className="dropdown-item">
                                                        <NavLink className="nav-link"
                                                            to="/admin/packages"
                                                            style={({ isActive }) => isActive ? {
                                                                fontWeight: "bold",
                                                                color: "#636"
                                                            } : undefined}>
                                                            All Packages
                                                        </NavLink>
                                                    </li>
                                                    <li className="dropdown-item">
                                                        <NavLink className="nav-link"
                                                            to="/admin/tours"
                                                            style={({ isActive }) => isActive ? {
                                                                fontWeight: "bold",
                                                                color: "#636"
                                                            } : undefined}>
                                                            All Tours
                                                        </NavLink>
                                                    </li>
                                                </ul>
                                            </li>}
                                            <li className="nav-item">
                                                <NavLink onClick={logOut} className="nav-link"
                                                    to="/home"
                                                    style={({ isActive }) => isActive ? {
                                                        fontWeight: "bold",
                                                        color: "#636"
                                                    } : undefined}>
                                                    LogOut
                                                </NavLink>
                                            </li>
                                            {/* Display User name if provided otherwise show anonymousUser  */}
                                            <li className="nav-item">
                                                <Link className="nav-link disabled" to="/" tabIndex="-1" aria-disabled="true">
                                                    {user?.displayName ? user.displayName : 'AnonymousUser'}
                                                </Link>
                                            </li>
                                        </> : ''
                                }
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>
        </>
    );
};

export default Header;