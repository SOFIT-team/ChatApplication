import React from 'react';
import { Outlet } from 'react-router-dom';
import LeftSidebar from '../components/LeftSidebar.jsx';
import SidebarGroup from '../components/SidebarGroup.jsx';
import NewChatModal from '../components/modals/NewChatModal.jsx';
import NewGroupModal from '../components/modals/NewGroupModal.jsx';

const AppLayout = () => {
    return (
        <div className="main-wrapper" style={{ visibility: "visible" }}>
            <div className="content main_content">
                <LeftSidebar />
                <SidebarGroup />
                <Outlet />
            </div>
            {/* Global modals */}
            <NewChatModal />
            <NewGroupModal />
        </div>
    );
};

export default AppLayout;
