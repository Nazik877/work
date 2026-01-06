import React from 'react';
import { Link } from 'react-router-dom';

const Layout = () => {
    return (
        <div>
            <nav>
              
                
                <Link to={'/mainpage'}>MainPage</Link> | {''}
                <Link to={'/about'}>About us</Link> | {''}
                <Link to={'/contact'}>Contact</Link> | {''}
             
            </nav>
        </div>
    );
};
export default Layout;