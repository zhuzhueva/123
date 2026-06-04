import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export function Component() {
    return (
        <div>
            <h1>component </h1>
            <nav>
                <Link to="service">Services</Link>
                <Link to="history">History</Link>
                <Link to="location">Location</Link>
            </nav>
            <Outlet />
        </div>
    );
}