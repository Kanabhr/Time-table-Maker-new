import React, { useState } from "react";
import { Admin, Teacher, Student } from "../../data/sidebarData";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

export default function SideBar() {
    const adminlinks = Admin;
    const teacherlinks = Teacher;
    const studentlinks = Student;
    const { user } = useSelector((state) => state.profile);
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);

    const getLinks = () => {
        if (user?.role === 'admin') return adminlinks;
        if (user?.role === 'teacher') return teacherlinks;
        if (user?.role === 'student') return studentlinks;
        return [];
    };

    const links = getLinks();

    return (
        <div >
            {/* Mobile toggle button */}
            <button
                onClick={toggleSidebar}
                className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-2 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
            >
                <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
            </button>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
                    onClick={toggleSidebar}
                ></div>
            )}

            {/* Sidebar */}
            <div className={`
                fixed md:static top-0 left-0 z-50
                w-64 h-full
                bg-gradient-to-b from-blue-800 to-blue-900 text-white
                p-4 flex flex-col gap-4
                transform transition-transform duration-300 ease-in-out
                ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                shadow-xl
            `}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold">Menu</h2>
                    <button
                        onClick={toggleSidebar}
                        className="md:hidden text-white hover:text-blue-200 transition-colors"
                    >
                        <FontAwesomeIcon icon={faTimes} />
                    </button>
                </div>

                <nav className="flex flex-col gap-2 flex-1">
                    {links.map((item, index) => (
                        <Link
                            to={item.link}
                            key={index}
                            onClick={() => setIsOpen(false)}
                            className={`
                                flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                                hover:bg-blue-700 hover:shadow-md hover:scale-105
                                ${location.pathname === item.link
                                    ? 'bg-blue-700 shadow-md scale-105 border-l-4 border-blue-300'
                                    : 'hover:bg-blue-700/50'
                                }
                            `}
                        >
                            <FontAwesomeIcon icon={item.icon} className="w-5 h-5" />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                {/* User info at bottom */}
                {user && (
                    <div className="mt-auto pt-4 border-t border-blue-700">
                        <div className="flex items-center gap-3 px-4 py-2 bg-blue-700/50 rounded-lg">
                            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                <span className="text-sm font-bold">{user.name?.charAt(0).toUpperCase()}</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium">{user.name}</p>
                                <p className="text-xs text-blue-200 capitalize">{user.role}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
