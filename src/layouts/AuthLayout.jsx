import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="main-wrapper d-block" style={{ visibility: "visible" }}>
            <Outlet />
        </div>
    );
};

export default AuthLayout;
