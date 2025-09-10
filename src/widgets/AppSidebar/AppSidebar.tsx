import React from 'react'; 
import { Link } from 'react-router-dom';
import { PATH } from '../../shared/routing/path';
import './AppSidebar.scss';

const menuLinks = [
    { to: PATH.BUSINESS, label: "Business" },
    { to: PATH.SEARCH, label: "Search" },
    { to: PATH.SETTINGS, label: "Settings" }
];
  
const navigationLinks = [
    { to: PATH.BUSINESS_ORGANIZATIONS, label: "Organizations" },
    { to: PATH.BUSINESS_CONTRACTORS, label: "Contractors" },
    { to: PATH.BUSINESS_CLIENTS, label: "Clients" }
];

const AppSidebar: React.FC = () => {
  return (
    <div className="AppSidebar">
        <div className="AppSidebar__menuBar">
            { menuLinks.map(({ to, label }) => <Link className="AppSidebar__menuLink" key={to} to={to}>{label}</Link>)}
        </div>
        <div className="AppSidebar__navigationBar">
            { navigationLinks.map(({ to, label }) => <Link className="AppSidebar__navigationLink" key={to} to={to}>{label}</Link>)}
        </div>
    </div>
  )
}

export default AppSidebar