import React from 'react';
import { Link } from 'react-router-dom';

export function Error404() {
    return (
        <div>
            <h1>404 Not Found</h1>
            <Link to="/">Go to Home</Link>
        </div>
    );
}