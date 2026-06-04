import React from "react";
import { Link } from "react-router-dom";

export function Home() {
    return (
        <div>
            <h1>Home</h1>
            <Link to="/Events">Events</Link>
            </div>
    );
}
export function Events() {
    return (
        <div>
            <h1>Events</h1>
            <Link to="/Products">Products</Link>
        </div>
    );
}
export function Products() {
    return (
        <div>
            <h1>Products</h1>
            <Link to="/Contact">Contact</Link>
        </div>
    );
}
export function Contact() {
    return (
        <div>
            <h1>Contact</h1>
            <Link to="/">Home</Link>
        </div>
    );
}
export function Services() {
    return (
        <div>
            <h1>Services</h1>
        </div>
    );
}
export function History() {
    return (
        <div>
            <h1>History</h1>
        </div>
    );
}
export function Location() {        
    return (
        <div>
            <h1>Location</h1>
        </div>
    );
}
export function Error404() {
    return (
        <div>
            <h1>404 Not Found</h1>
            <Link to="/">Go to Home</Link>
        </div>
    );
}
