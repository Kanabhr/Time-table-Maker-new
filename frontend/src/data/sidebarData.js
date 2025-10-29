import { faTachometerAlt, faBuilding, faChalkboard, faFlask, faCog, faBook, faCalendarAlt, faMapMarkerAlt, faMicroscope, faUserGraduate } from '@fortawesome/free-solid-svg-icons';

const Admin = [
    { name: "Dashboard", link: "/dashboard", icon: faTachometerAlt },
    { name: "Building", link: "/building", icon: faBuilding },
    { name: "Classroom", link: "/classroom", icon: faChalkboard },
    { name: "Lab", link: "/lab", icon: faFlask },
    { name: "Setting", link: "/setting", icon: faCog },
];
const Teacher = [
    { name: "Dashboard", link: "/dashboard", icon: faTachometerAlt },
    { name: "Courses", link: "/courses", icon: faBook },
    {name: "Classes", link: "/classes", icon: faChalkboard },
    { name: "My Timetables" , link: "/my-timetables", icon: faCalendarAlt },
    { name: "Assign Room", link: "/assign-room", icon: faMapMarkerAlt },
    { name: "My Labs", link: "/my-labs", icon: faMicroscope },
    { name: "Settings", link: "/settings", icon: faCog },
];
const Student = [
    { name: "Dashboard", link: "/dashboard", icon: faTachometerAlt },
    { name: "My Schedule", link: "/my-schedule", icon: faCalendarAlt },
    { name: "My Courses", link: "/my-courses", icon: faBook },
    { name: "Settings", link: "/settings", icon: faCog },
];
export { Admin, Teacher, Student };