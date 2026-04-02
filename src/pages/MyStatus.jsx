import React from 'react';
import { Link } from 'react-router-dom';

const MyStatus = () => {
    return (
        <>



            <div className="content main_content">

                {/*             
            <div className="sidebar-menu">
                <div className="logo">
                    <Link to="/index-2" className="logo-normal"><img src="/assets/img/logo.svg" alt="Logo" /></Link>
                </div>
                <div className="menu-wrap">
                    <div className="main-menu">
                        <ul className="nav">
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Chats" data-bs-custom-className="tooltip-primary">
                                <Link to="/index-2" data-bs-toggle="tab" data-bs-target="#chat-menu">
                                    <i className="ti ti-message-2-heart"></i>
                                </Link>
                            </li>
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Contacts" data-bs-custom-className="tooltip-primary"> 
                                <Link to="#" data-bs-toggle="tab" data-bs-target="#contact-menu">
                                    <i className="ti ti-user-shield"></i>
                                </Link>
                            </li>
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Groups" data-bs-custom-className="tooltip-primary">
                                <Link to="#" className="" data-bs-toggle="tab" data-bs-target="#group-menu">
                                    <i className="ti ti-users-group"></i>
                                </Link>
                            </li>
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Status" data-bs-custom-className="tooltip-primary">
                                <Link to="#" className="active" data-bs-toggle="tab" data-bs-target="#status-menu">
                                    <i className="ti ti-circle-dot"></i>
                                </Link>
                            </li>
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Calls" data-bs-custom-className="tooltip-primary">
                                <Link to="#" data-bs-toggle="tab" data-bs-target="#call-menu">
                                    <i className="ti ti-phone-call"></i>
                                </Link>
                            </li>
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Profile" data-bs-custom-className="tooltip-primary">
                                <Link to="#" data-bs-toggle="tab" data-bs-target="#profile-menu">
                                    <i className="ti ti-user-circle"></i>
                                </Link>
                            </li>
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Settings" data-bs-custom-className="tooltip-primary">
                                <Link to="#" data-bs-toggle="tab" data-bs-target="#setting-menu">
                                    <i className="ti ti-settings"></i>
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="profile-menu">
                        <ul>
                            <li>
                                <Link to="#" id="dark-mode-toggle" className="dark-mode-toggle active">
                                    <i className="ti ti-moon"></i>
                                </Link>
                                <Link to="#" id="light-mode-toggle" className="dark-mode-toggle">
                                    <i className="ti ti-sun"></i>
                                </Link>
                            </li>
                            <li>
                                <div className="dropdown">
                                    <Link to="#" className="avatar avatar-md" data-bs-toggle="dropdown">
                                        <img src="/assets/img/profiles/avatar-16.jpg" alt="img" className="rounded-circle" />
                                    </Link>
                                    <div className="dropdown-menu dropdown-menu-end p-3">
                                        <Link to="/signin" className="dropdown-item"><i className="ti ti-logout-2 me-2"></i>Logout </Link>
                                    </div>
                                </div>   
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
		
            
            <div className="sidebar-group left-sidebar chat_sidebar flex-shrink-0">

                <div className="tab-content">
                    <div className="tab-pane fade " id="chat-menu">

                        
                        <div id="chats1" className="sidebar-content active slimscroll">
        
                            <div className="slimscroll">
        
                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Chats</h4>
                                        <div className="d-flex align-items-center mb-3">
                                            <Link to="#" data-bs-toggle="modal" data-bs-target="#new-chat" className="text-primary fs-24 me-2"><i className="ti ti-circle-plus"></i></Link>
                                            <div className="dropdown">
                                                <Link to="#" data-bs-toggle="dropdown" className="fs-16 text-default">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu p-3">
                                                    <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#invite"><i className="ti ti-send me-2"></i>Invite Others</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                               
                                    
                                    <div className="search-wrap">
                                        <form action="https://dreamschat.dreamstechnologies.com/html/template/chat.html">
                                            <div className="input-group">
                                                <input type="text" className="form-control" placeholder="Search For Contacts or Messages" />
                                                <span className="input-group-text"><i className="ti ti-search"></i></span>
                                            </div>
                                        </form>
                                    </div>
                                     
                                </div>       
        
                                
                                <div className="top-online-contacts">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <h5 className="mb-3">Recent Chats</h5>
                                        <div className="dropdown mb-3">
                                            <Link to="#" className="text-default" data-bs-toggle="dropdown" aria-expanded="false"><i className="ti ti-dots-vertical"></i></Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item mb-1" to="#"><i className="ti ti-eye-off me-2"></i>Hide Recent</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="feather-users me-2"></i>Active Contacts</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="swiper-container overflow-hidden">
                                        <div className="swiper-wrapper">
                                            <div className="swiper-slide">
                                                <Link to="/chat" className="chat-status text-center">
                                                    <div className="avatar avatar-lg online d-block">
                                                        <img src="/assets/img/profiles/avatar-11.jpg" alt="Image" className="rounded-circle" />
                                                    </div>
                                                    <p>Nichol</p>
                                                </Link>
                                            </div>
                                            <div className="swiper-slide">
                                                <Link to="/chat" className="chat-status text-center">
                                                    <div className="avatar avatar-lg online d-block">
                                                        <img src="/assets/img/profiles/avatar-12.jpg" alt="Image" className="rounded-circle" />
                                                    </div>
                                                    <p>Titus</p>
                                                </Link>
                                            </div>
                                            <div className="swiper-slide">
                                                <Link to="/chat" className="chat-status text-center">
                                                    <div className="avatar avatar-lg online d-block">
                                                        <img src="/assets/img/profiles/avatar-14.jpg" alt="Image" className="rounded-circle" />
                                                    </div>
                                                    <p>Geoffrey</p>
                                                </Link>
                                            </div>
                                            <div className="swiper-slide">
                                                <Link to="/chat" className="chat-status text-center">
                                                    <div className="avatar avatar-lg online d-block">
                                                        <img src="/assets/img/profiles/avatar-15.jpg" alt="Image" className="rounded-circle" />
                                                    </div>
                                                    <p>Laverty</p>
                                                </Link>
                                            </div>
                                            <div className="swiper-slide">
                                                <Link to="/chat" className="chat-status text-center">
                                                    <div className="avatar avatar-lg online bg-primary avatar-rounded">
                                                        <span className="avatar-title fs-14 fw-medium">KG</span>
                                                    </div>
                                                    <p>Kitamura</p>
                                                </Link>
                                            </div>
                                            <div className="swiper-slide">
                                                <Link to="/chat" className="chat-status text-center">
                                                    <div className="avatar avatar-lg online d-block">
                                                        <img src="/assets/img/profiles/avatar-01.jpg" alt="Image" className="rounded-circle" />
                                                    </div>
                                                    <p>Mark</p>
                                                </Link>
                                            </div>
                                            <div className="swiper-slide">
                                                <Link to="/chat" className="chat-status text-center">
                                                    <div className="avatar avatar-lg online d-block">
                                                        <img src="/assets/img/profiles/avatar-05.jpg" alt="Image" className="rounded-circle" />
                                                    </div>
                                                    <p>Smith</p>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
        
                                <div className="sidebar-body chat-body" id="chatsidebar">
                                   
                                    
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h5 className="chat-title">All Chats</h5>
                                        <div className="dropdown">
                                            <Link to="#" className="text-default fs-16" data-bs-toggle="dropdown" aria-expanded="false"><i className="ti ti-filter"></i></Link>
                                            <ul className=" dropdown-menu dropdown-menu-end p-3" id="innerTab" role="tablist">
                                                <li role="presentation">
                                                    <Link className="dropdown-item active" id="all-chats-tab" data-bs-toggle="tab" href="#all-chats" role="tab" aria-controls="all-chats" aria-selected="true" onClick={() => {}} >All Chats</Link>
                                                </li>
                                                <li role="presentation">
                                                    <Link className="dropdown-item" id="favourites-chat-tab" data-bs-toggle="tab" href="#favourites-chat" role="tab" aria-controls="favourites-chat" aria-selected="false" onClick={() => {}} >Favourite Chats</Link>
                                                </li>
                                                <li role="presentation">
                                                    <Link className="dropdown-item" id="pinned-chats-tab" data-bs-toggle="tab" href="#pinned-chats" role="tab" aria-controls="pinned-chats" aria-selected="false" onClick={() => {}} >Pinned Chats</Link>
                                                </li>
                                                <li role="presentation">
                                                    <Link className="dropdown-item" id="archive-chats-tab" data-bs-toggle="tab" href="#archive-chats" role="tab" aria-controls="archive-chats" aria-selected="false" onClick={() => {}} >Archive Chats</Link>
                                                </li>
                                                <li role="presentation">
                                                    <Link className="dropdown-item" id="trash-chats-tab" data-bs-toggle="tab" href="#trash-chats" role="tab" aria-controls="trash-chats" aria-selected="false" onClick={() => {}} >Trash</Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                    
                                    <div className="tab-content" id="innerTabContent">
                                        <div className="tab-pane fade show active" id="all-chats" role="tabpanel" aria-labelledby="all-chats-tab">
                                            <div className="chat-users-wrap">
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle border border-warning border-2" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Mark Villiams</h6>
                                                                <p><span className="animate-typing">is typing
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    </span>
                                                                </p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                        
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list"> 
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sarika Jain</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">06:12 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Clyde Smith</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">03:15 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">55</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-pink avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">AG</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Amfr_boys_Group</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Yesterday</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">5</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Carla Jenkins</h6>
                                                                <p className="text-success"><i className="ti ti-video-plus me-2"></i>Incoming Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Sunday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Federico Wells</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Wednesday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                    <i className="bx bx-check-double"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Edward Lietz</h6>
                                                                <p><i className="ti ti-file me-2"></i>Document</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-skyblue online avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">GU</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Gustov_family</h6>
                                                                <p>Please Check<span className="text-primary ms-1">@rev</span></p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">24 Jul 2024</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-07.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Estell Gibson</h6>
                                                                <p className="text-danger"><i className="ti ti-video-off me-2"></i>Missed Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-08.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sharon Ford</h6>
                                                                <p>Hi How are you 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-09.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Thomas Rethman</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Wilbur Martinez</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-11.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Danielle Baker</h6>
                                                                <p><i className="ti ti-map-pin-plus me-2"></i>Location</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-13.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Morkel Jerrin</h6>
                                                                <p><i className="ti ti-video me-2"></i>Video</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>      
                                            </div>
                                        </div>
                                        <div className="tab-pane fade" id="favourites-chat" role="tabpanel" aria-labelledby="favourites-chat-tab">
                                            <div className="chat-users-wrap">
                                                    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Clyde Smith</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">03:15 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">55</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-pink avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">AG</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Amfr_boys_Group</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Yesterday</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">5</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Carla Jenkins</h6>
                                                                <p className="text-success"><i className="ti ti-video-plus me-2"></i>Incoming Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Sunday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Federico Wells</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Wednesday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                    <i className="bx bx-check-double"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle border border-warning border-2" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Mark Villiamss</h6>
                                                                <p><span className="animate-typing">is typing
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    </span>
                                                                </p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                        
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list"> 
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sarika Jain</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">06:12 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Edward Lietz</h6>
                                                                <p><i className="ti ti-file me-2"></i>Document</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-skyblue online avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">GU</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Gustov_family</h6>
                                                                <p>Please Check<span className="text-primary ms-1">@rev</span></p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">24 Jul 2024</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-07.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Estell Gibson</h6>
                                                                <p className="text-danger"><i className="ti ti-video-off me-2"></i>Missed Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-08.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sharon Ford</h6>
                                                                <p>Hi How are you 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-09.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Thomas Rethman</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Wilbur Martinez</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-11.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Danielle Baker</h6>
                                                                <p><i className="ti ti-map-pin-plus me-2"></i>Location</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-13.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Morkel Jerrin</h6>
                                                                <p><i className="ti ti-video me-2"></i>Video</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>      
                                            </div>
                                        </div>
                                        <div className="tab-pane fade" id="pinned-chats" role="tabpanel" aria-labelledby="pinned-chats-tab">
                                            <div className="chat-users-wrap">
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Carla Jenkins</h6>
                                                                <p className="text-success"><i className="ti ti-video-plus me-2"></i>Incoming Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Sunday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Federico Wells</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Wednesday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                    <i className="bx bx-check-double"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Clyde Smith</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">03:15 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">55</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-pink avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">AG</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Amfr_boys_Group</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Yesterday</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">5</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div> 
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle border border-warning border-2" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Mark Villiamss</h6>
                                                                <p><span className="animate-typing">is typing
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    </span>
                                                                </p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                        
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list"> 
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sarika Jain</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">06:12 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Edward Lietz</h6>
                                                                <p><i className="ti ti-file me-2"></i>Document</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-skyblue online avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">GU</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Gustov_family</h6>
                                                                <p>Please Check<span className="text-primary ms-1">@rev</span></p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">24 Jul 2024</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-07.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Estell Gibson</h6>
                                                                <p className="text-danger"><i className="ti ti-video-off me-2"></i>Missed Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-08.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sharon Ford</h6>
                                                                <p>Hi How are you 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-09.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Thomas Rethman</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Wilbur Martinez</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-11.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Danielle Baker</h6>
                                                                <p><i className="ti ti-map-pin-plus me-2"></i>Location</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-13.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Morkel Jerrin</h6>
                                                                <p><i className="ti ti-video me-2"></i>Video</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>      
                                            </div>
                                        </div>
                                        <div className="tab-pane fade" id="archive-chats" role="tabpanel" aria-labelledby="archive-chats-tab">
                                            <div className="chat-users-wrap">
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Clyde Smith</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">03:15 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">55</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-pink avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">AG</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Amfr_boys_Group</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Yesterday</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">5</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div> 
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Carla Jenkins</h6>
                                                                <p className="text-success"><i className="ti ti-video-plus me-2"></i>Incoming Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Sunday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Federico Wells</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Wednesday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                    <i className="bx bx-check-double"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div> 
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle border border-warning border-2" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Mark Villiamss</h6>
                                                                <p><span className="animate-typing">is typing
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    </span>
                                                                </p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                        
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list"> 
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sarika Jain</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">06:12 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Edward Lietz</h6>
                                                                <p><i className="ti ti-file me-2"></i>Document</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-skyblue online avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">GU</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Gustov_family</h6>
                                                                <p>Please Check<span className="text-primary ms-1">@rev</span></p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">24 Jul 2024</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-07.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Estell Gibson</h6>
                                                                <p className="text-danger"><i className="ti ti-video-off me-2"></i>Missed Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-08.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sharon Ford</h6>
                                                                <p>Hi How are you 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-09.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Thomas Rethman</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Wilbur Martinez</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-11.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Danielle Baker</h6>
                                                                <p><i className="ti ti-map-pin-plus me-2"></i>Location</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-13.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Morkel Jerrin</h6>
                                                                <p><i className="ti ti-video me-2"></i>Video</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>      
                                            </div>
                                        </div>
                                        <div className="tab-pane fade" id="trash-chats" role="tabpanel" aria-labelledby="trash-chats-tab">
                                            <div className="chat-users-wrap">
                                                <div className="chat-list"> 
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sarika Jain</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">06:12 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div> 
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Clyde Smith</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">03:15 AM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">55</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle border border-warning border-2" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Mark Villiamss</h6>
                                                                <p><span className="animate-typing">is typing
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    <span className="dot"></span>
                                                                    </span>
                                                                </p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                        
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-pink avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">AG</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Amfr_boys_Group</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Yesterday</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">5</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div> 
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Carla Jenkins</h6>
                                                                <p className="text-success"><i className="ti ti-video-plus me-2"></i>Incoming Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Sunday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Federico Wells</h6>
                                                                <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">Wednesday</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">12</span>
                                                                    <i className="bx bx-check-double"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Edward Lietz</h6>
                                                                <p><i className="ti ti-file me-2"></i>Document</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>  
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg bg-skyblue online avatar-rounded me-2">
                                                            <span className="avatar-title fs-14 fw-medium">GU</span>
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Gustov_family</h6>
                                                                <p>Please Check<span className="text-primary ms-1">@rev</span></p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">24 Jul 2024</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>    
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-07.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Estell Gibson</h6>
                                                                <p className="text-danger"><i className="ti ti-video-off me-2"></i>Missed Video Call</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-08.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Sharon Ford</h6>
                                                                <p>Hi How are you 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-09.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Thomas Rethman</h6>
                                                                <p>Do you know which...</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Wilbur Martinez</h6>
                                                                <p>Haha oh man 🔥</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-pin me-2"></i>
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-11.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Danielle Baker</h6>
                                                                <p><i className="ti ti-map-pin-plus me-2"></i>Location</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-checks text-success"></i>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>   
                                                <div className="chat-list">
                                                    <Link to="/chat" className="chat-user-list">
                                                        <div className="avatar avatar-lg online me-2">
                                                            <img src="/assets/img/profiles/avatar-13.jpg" className="rounded-circle" alt="image" />
                                                        </div>
                                                        <div className="chat-user-info">
                                                            <div className="chat-user-msg">
                                                                <h6>Morkel Jerrin</h6>
                                                                <p><i className="ti ti-video me-2"></i>Video</p>
                                                            </div>
                                                            <div className="chat-user-time">
                                                                <span className="time">02:40 PM</span>
                                                                <div className="chat-pin">
                                                                    <i className="ti ti-heart-filled text-warning me-2"></i>
                                                                    <span className="count-message fs-12 fw-semibold">25</span>
                                                                </div>
                                                            </div>    
                                                        </div>
                                                    </Link>                    
                                                    <div className="chat-dropdown">
                                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                                            <i className="ti ti-dots-vertical"></i>
                                                        </Link>
                                                         <ul className="dropdown-menu dropdown-menu-end p-3">
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Chat</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Chats</Link></li>
                                                            <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                        </ul>
                                                    </div>     
                                                </div>      
                                            </div>
                                        </div>
                                    </div>
                                    
                                    
                                </div>
        
                            </div>
        
                        </div>
                        

                    </div>

                    
                    <div className="tab-pane fade" id="contact-menu">
                         
                        <div className="sidebar-content active slimscroll">

                            <div className="slimscroll">

                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Contacts</h4>
                                        <div className="d-flex align-items-center mb-3">
                                            <Link to="#" data-bs-toggle="modal" data-bs-target="#add-contact" className="text-primary fs-24 me-2"><i className="ti ti-circle-plus"></i></Link>
                                        </div>
                                    </div>
                            
                                    
                                    <div className="search-wrap">
                                        <form action="#">
                                            <div className="input-group">
                                                <input type="text" className="form-control" placeholder="Search Contacts" />
                                                <span className="input-group-text"><i className="ti ti-search"></i></span>
                                            </div>
                                        </form>
                                    </div>
                                     
                                </div>   

                                <div className="sidebar-body chat-body">
                                
                                    
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h5>All Contacts</h5>
                                    </div>
                                    

                                    <div className="chat-users-wrap">
                                        <div className="mb-4">
                                            <h6 className="mb-2">A</h6>   
                                            <div className="chat-list">
                                                <Link to="#" data-bs-toggle="modal" data-bs-target="#contact-details" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Aaryian Jose</h6>
                                                            <p>last seen 5 days ago</p>
                                                        </div>
                                                    </div>
                                                </Link>      
                                            </div> 
                                        </div>
                                        <div className="mb-4">
                                            <h6 className="mb-2">C</h6>   
                                            <div className="chat-list"> 
                                                <Link to="#" data-bs-toggle="modal" data-bs-target="#contact-details" className="chat-user-list">
                                                    <div className="avatar avatar-lg offline me-2">
                                                        <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Clyde Smith</h6>
                                                            <p>is busy now!</p>
                                                        </div>
                                                    </div>
                                                </Link>     
                                            </div>  
                                            <div className="chat-list">
                                                <Link to="#" data-bs-toggle="modal" data-bs-target="#contact-details" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Carla Jenkins</h6>
                                                            <p>is online now</p>
                                                        </div> 
                                                    </div>
                                                </Link>       
                                            </div>  
                                        </div>
                                        <div className="mb-4">
                                            <h6 className="mb-2">D</h6>     
                                            <div className="chat-list">
                                                <Link to="#" data-bs-toggle="modal" data-bs-target="#contact-details" className="chat-user-list">
                                                    <div className="avatar avatar-lg away me-2">
                                                        <img src="/assets/img/profiles/avatar-14.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Danielle Baker</h6>
                                                            <p>last seen a week ago</p>
                                                        </div>
                                                    </div>
                                                </Link>     
                                            </div>    
                                        </div>
                                        <div className="mb-4">
                                            <h6 className="mb-2">E</h6>   
                                            <div className="chat-list">
                                                <Link to="#" data-bs-toggle="modal" data-bs-target="#contact-details" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Edward Lietz</h6>
                                                            <p>Do you know which App or ...</p>
                                                        </div>
                                                    </div>
                                                </Link>    
                                            </div>    
                                        </div>
                                        <div className="mb-4">
                                            <h6 className="mb-2">F</h6>   
                                            <div className="chat-list">
                                                <Link to="#" data-bs-toggle="modal" data-bs-target="#contact-details" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-07.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Federico Wells</h6>
                                                            <p>last seen 10 min ago</p>
                                                        </div>
                                                    </div>
                                                </Link>    
                                            </div>  
                                        </div>
                                    </div>
                                </div>

                            </div>

                        </div>
                        
                    </div>
                    

                    
                    <div className="tab-pane fade" id="group-menu">

                        
                        <div className="sidebar-content active slimscroll">
        
                            <div className="slimscroll">
        
                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Group</h4>
                                        <div className="d-flex align-items-center mb-3">
                                            <Link to="#" data-bs-toggle="modal" data-bs-target="#new-chat" className="text-primary fs-24 me-2"><i className="ti ti-circle-plus"></i></Link>
                                            <div className="dropdown">
                                                <Link to="#" data-bs-toggle="dropdown" className="fs-16 text-default">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu p-3">
                                                    <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#invite"><i className="ti ti-send me-2"></i>Invite Others</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                               
                                    
                                    <div className="search-wrap">
                                        <form action="#">
                                            <div className="input-group">
                                                <input type="text" className="form-control" placeholder="Search For Contacts or Messages" />
                                                <span className="input-group-text"><i className="ti ti-search"></i></span>
                                            </div>
                                        </form>
                                    </div>
                                     
                                </div>       
        
                                <div className="sidebar-body chat-body">
                                   
                                    
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h5>All Groups</h5>
                                    </div>
                                    
        
                                    <div className="chat-users-wrap">
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-01.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>The Dream Team</h6>
                                                        <p><span className="animate-typing">is typing
                                                            <span className="dot"></span>
                                                            <span className="dot"></span>
                                                            <span className="dot"></span>
                                                            </span>
                                                        </p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-pin me-2"></i>
                                                            <span className="count-message fs-12 fw-semibold">12</span>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                        
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                 <ul className="dropdown-menu dropdown-menu-end p-3">
                                                    <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                    <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                    <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                    <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                    <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                                </ul>
                                            </div>     
                                        </div>    
                                        <div className="chat-list"> 
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-02.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>The Meme Team</h6>
                                                        <p>Do you know which...</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">06:12 AM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-pin me-2"></i>
                                                            <i className="ti ti-checks text-success"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>    
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-03.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Tech Talk Tribe</h6>
                                                        <p>Haha oh man</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">03:15 AM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-pin me-2"></i>
                                                            <span className="count-message fs-12 fw-semibold">55</span>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>    
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg bg-pink avatar-rounded me-2">
                                                    <span className="avatar-title fs-14 fw-medium">AG</span>
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Amfr_boys_Group</h6>
                                                        <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">Yesterday</span>
                                                        <div className="chat-pin">
                                                            <span className="count-message fs-12 fw-semibold">5</span>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>    
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-04.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>The Academic Alliance</h6>
                                                        <p className="text-success"><i className="ti ti-video-plus me-2"></i>Incoming Video Call</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">Sunday</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-checks text-success"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>    
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-05.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>The Chill Zone</h6>
                                                        <p><i className="ti ti-photo me-2"></i>Photo</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">Wednesday</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-pin me-2"></i>
                                                            <span className="count-message fs-12 fw-semibold">12</span>
                                                            <i className="bx bx-check-double"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>    
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-06.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Squad Goals</h6>
                                                        <p><i className="ti ti-file me-2"></i>Document</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-checks text-success"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>  
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg bg-skyblue online avatar-rounded me-2">
                                                    <span className="avatar-title fs-14 fw-medium">GU</span>
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Gustov_family</h6>
                                                        <p>Please Check<span className="text-primary ms-1">@rev</span></p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">24 Jul 2024</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-heart-filled text-warning me-2"></i>
                                                            <span className="count-message fs-12 fw-semibold">25</span>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>    
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-07.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Scholars Society</h6>
                                                        <p className="text-danger"><i className="ti ti-video-off me-2"></i>Missed Video Call</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-heart-filled text-warning me-2"></i>
                                                            <i className="ti ti-checks text-success"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>   
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-08.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Travel Tribe</h6>
                                                        <p>Hi How are you</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <span className="count-message fs-12 fw-semibold">25</span>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>   
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-09.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Fitness Fanatics</h6>
                                                        <p>Do you know which...</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-heart-filled text-warning"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>   
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-10.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>The Quest Crew</h6>
                                                        <p>Haha oh man</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-pin me-2"></i>
                                                            <i className="ti ti-checks text-success"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>   
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-11.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Game Changers</h6>
                                                        <p><i className="ti ti-map-pin-plus me-2"></i>Location</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-checks text-success"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>   
                                        <div className="chat-list">
                                            <Link to="/group-chat" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/groups/group-12.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Movie Buffs</h6>
                                                        <p><i className="ti ti-video me-2"></i>Video</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">02:40 PM</span>
                                                        <div className="chat-pin">
                                                            <i className="ti ti-heart-filled text-warning me-2"></i>
                                                            <span className="count-message fs-12 fw-semibold">25</span>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                    
                                            <div className="chat-dropdown">
                                                <Link className="#" to="#" data-bs-toggle="dropdown">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu dropdown-menu-end p-3">
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-box-align-right me-2"></i>Archive Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Pin Group</Link></li>
                                                   <li><Link className="dropdown-item" to="#"><i className="ti ti-square-check me-2"></i>Mark as Unread</Link></li>
                                               </ul>
                                            </div>     
                                        </div>      
                                    </div>
                                </div>
        
                            </div>
        
                        </div>
                        

                    </div>
                    
                    
                    
                    <div className="tab-pane fade active show" id="status-menu">
                        <div id="chats" className="sidebar-content active slimscroll">

                            <div className="slimscroll">
        
                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Status</h4>
                                        <div className="d-flex align-items-center mb-3">
                                            <Link to="#" data-bs-toggle="modal" data-bs-target="#new-status" className="add-icon text-white bg-primary fs-16 d-flex justify-content-center align-items-center">
                                                <i className="ti ti-plus"></i>
                                            </Link>
                                        </div>
                                    </div>
                               
                                    
                                    <div className="search-wrap">
                                        <form action="#">
                                            <div className="input-group">
                                                <input type="text" className="form-control" placeholder="Search Contacts" />
                                                <span className="input-group-text"><i className="ti ti-search"></i></span>
                                            </div>
                                        </form>
                                    </div>
                                     
                                </div>       
        
        
                                <div className="sidebar-body chat-body" id="chatsidebar2">
                                   <div className="status-list">
                                        
                                        <div className="d-flex  mb-3">
                                            <h5>My Status</h5>
                                            
                                        </div>
                                        
        
                                        <div className="chat-users-wrap">
                                            <div className="position-relative">
                                                <Link to="/my-status" className="chat-user-list mb-0">
                                                    <div className="avatar avatar-lg idle me-2">
                                                        <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Rabino Desilva</h6>
                                                            <p>Today at 06:25 AM</p>
                                                        </div>
                                                        
                                                    </div>
                                                </Link>                        
                                                <div className="chats-dropdown">
                                                    <Link className="#" to="#" data-bs-toggle="dropdown">
                                                        <i className="ti ti-dots-vertical"></i>
                                                    </Link>
                                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-share-3 me-2"></i>Share Status</Link></li>
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                    </ul>
                                                </div>     
                                            </div>
                                        </div>
                                   </div>
                                   <div className="status-list">
                                        
                                        <div className="d-flex  mb-3">
                                            <h5>Recent Updates</h5>
                                            
                                        </div>
                                        
        
                                        <div className="chat-users-wrap">
                                            <div className="position-relative">
                                                <Link to="/user-status" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Federico Wells</h6>
                                                            <p>4 hrs ago</p>
                                                        </div>
                                                        
                                                    </div>
                                                </Link>                        
                                                <div className="chats-dropdown">
                                                    <Link className="#" to="#" data-bs-toggle="dropdown">
                                                        <i className="ti ti-dots-vertical"></i>
                                                    </Link>
                                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute</Link></li>
                                                    </ul>
                                                </div>     
                                            </div>
                                            <div className="position-relative">
                                                <Link to="/user-status" className="chat-user-list mb-0">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-13.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Morkel Jerrin</h6>
                                                            <p>Today at 7:15 AM</p>
                                                        </div>
                                                        
                                                    </div>
                                                </Link>                        
                                                <div className="chats-dropdown">
                                                    <Link className="#" to="#" data-bs-toggle="dropdown">
                                                        <i className="ti ti-dots-vertical"></i>
                                                    </Link>
                                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute</Link></li>
                                                    </ul>
                                                </div>     
                                            </div>
                                        </div>
                                    </div>
                                   <div className="status-list">
                                        
                                        <div className="d-flex  mb-3">
                                            <h5>Already Seen</h5>
                                            
                                        </div>
                                        
        
                                        <div className="chat-users-wrap">
                                            <div className="position-relative">
                                                <Link to="/user-status" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-07.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Danielle Baker</h6>
                                                            <p>Just Now</p>
                                                        </div>
                                                        
                                                    </div>
                                                </Link>                        
                                                <div className="chats-dropdown">
                                                    <Link className="#" to="#" data-bs-toggle="dropdown">
                                                        <i className="ti ti-dots-vertical"></i>
                                                    </Link>
                                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute</Link></li>
                                                    </ul>
                                                </div>     
                                            </div>
                                            <div className="position-relative">
                                                <Link to="/user-status" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Edward Lietz</h6>
                                                            <p>2 hrs ago</p>
                                                        </div>
                                                        
                                                    </div>
                                                </Link>                        
                                                <div className="chats-dropdown">
                                                    <Link className="#" to="#" data-bs-toggle="dropdown">
                                                        <i className="ti ti-dots-vertical"></i>
                                                    </Link>
                                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute</Link></li>
                                                    </ul>
                                                </div>     
                                            </div>
                                            <div className="position-relative">
                                                <Link to="/user-status" className="chat-user-list">
                                                    <div className="avatar avatar-lg offline me-2">
                                                        <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Sarika Jain</h6>
                                                            <p>Today at 06:15 AM</p>
                                                        </div>
                                                        
                                                    </div>
                                                </Link>                        
                                                <div className="chats-dropdown">
                                                    <Link className="#" to="#" data-bs-toggle="dropdown">
                                                        <i className="ti ti-dots-vertical"></i>
                                                    </Link>
                                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute</Link></li>
                                                    </ul>
                                                </div>     
                                            </div>
                                            <div className="position-relative">
                                                <Link to="/user-status" className="chat-user-list mb-0">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Wilbur Martinez</h6>
                                                            <p>Today at 04:20 AM</p>
                                                        </div>
                                                        
                                                    </div>
                                                </Link>                        
                                                <div className="chats-dropdown">
                                                    <Link className="#" to="#" data-bs-toggle="dropdown">
                                                        <i className="ti ti-dots-vertical"></i>
                                                    </Link>
                                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-volume-off me-2"></i>Mute</Link></li>
                                                    </ul>
                                                </div>     
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
        
                            </div>
        
                        </div>
                    </div>
                    

                    
                    <div className="tab-pane fade" id="profile-menu">
                        
                        <div className="sidebar-content active slimscroll">
                            <div className="slimscroll">
                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Profile</h4>
                                    </div>
                                </div>   

                                
                                <div className="profile mx-3">
                                    <div className="border-bottom text-center pb-3 mx-1">
                                        <div className="d-flex justify-content-center ">
                                            <span className="avatar avatar-xxxl online mb-4">
                                                <img src="/assets/img/profiles/avatar-16.jpg" className="rounded-circle" alt="user" />
                                            </span>
                                        </div>
                                        <div>
                                            <h6 className="fs-16">Salom Katherine</h6>
                                            <div className="d-flex justify-content-center">
                                                <span className="fs-14 text-center">Web Designer</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                

                                <div className="sidebar-body chat-body">
                                
                                    
                                    <h5 className="mb-2">Profile Info</h5>
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Name</h6>
                                                    <p className="fs-16 ">Salom Katherine</p>
                                                </div>
                                                <span><i className="ti ti-user-circle fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Phone</h6>
                                                    <p className="fs-16">514-245-98315</p>
                                                </div>
                                                <span><i className="ti ti-phone-check fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list  profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Gender</h6>
                                                    <p className="fs-16">Female</p>
                                                </div>
                                                <span><i className="ti ti-user-star fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Email Address</h6>
                                                    <p className="fs-16">info@example.com</p>
                                                </div>
                                                <span><i className="ti ti-mail-heart fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Bio</h6>
                                                    <p className="fs-16">Web Designer</p>
                                                </div>
                                                <span><i className="ti ti-user-check fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Location</h6>
                                                    <p className="fs-16">Portland, USA</p>
                                                </div>
                                                <span><i className="ti ti-map-2 fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fs-14">Join Date</h6>
                                                    <p className="fs-16">01 July 2024</p>
                                                </div>
                                                <span><i className="ti ti-calendar-event fs-16"></i></span>
                                            </div>
                                        </div>
                                    </div>
                                    

                                    
                                    <h5 className="mb-2">Status</h5>
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Active Status</h6>
                                                    <p className="fs-16 ">Show when you’re active</p>
                                                </div>
                                                <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                    <input className="form-check-input" type="checkbox" role="switch" checked="" />
                                                </div>
                                            </div>
                                            <div className="d-flex profile-list justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fs-14">Friends Status</h6>
                                                    <p className="fs-16 ">Show friends status in chat</p>
                                                </div>
                                                <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                    <input className="form-check-input" type="checkbox" role="switch" checked="" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    

                                    
                                    <h5 className="mb-2">Social Media</h5>
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Facebook</h6>
                                                    <p className="fs-16 ">@SalomKatherine</p>
                                                </div>
                                                <span><i className="ti ti-brand-facebook fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list justify-content-between align-items-center border-bottom mb-3 pb-3">
                                                <div>
                                                    <h6 className="fs-14">Instagram Linkedin</h6>
                                                    <p className="fs-16 ">@SalomKatherine</p>
                                                </div>
                                                <span><i className="ti ti-brand-instagram fs-16"></i></span>
                                            </div>
                                            <div className="d-flex profile-list justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fs-14">Linkedin</h6>
                                                    <p className="fs-16 ">@SalomKatherine</p>
                                                </div>
                                                <span><i className="ti ti-brand-linkedin fs-16"></i></span>
                                            </div>
                                        </div>
                                    </div>
                                    

                                    
                                    <h5 className="mb-2">Deactivate </h5>
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex profile-list justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fs-14">Deactivate Account</h6>
                                                    <p className="fs-16 ">Deactivate your Account</p>
                                                </div>
                                                <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                    <input className="form-check-input" type="checkbox" role="switch" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>   
                                    

                                    
                                    <h5 className="mb-2">Logout</h5>
                                    <div className="card mb-3">
                                        <div className="card-body">
                                            <div className="d-flex profile-list justify-content-between align-items-center">
                                                <div>
                                                    <h6 className="fs-14">Logout</h6>
                                                    <p className="fs-16 ">Sign out from this Device</p>
                                                </div>
                                                <Link to="/login" className="link-icon"><i className="ti ti-logout fs-16"></i></Link>
                                            </div>
                                        </div>
                                    </div>   
                                    

                                </div>

                            </div>

                        </div>
                        
                    </div>
                     

                    
                    <div className="tab-pane fade" id="call-menu">
                        <div className="sidebar-content active slimscroll">

                            <div className="slimscroll">
        
                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Calls</h4>
                                        <div className="d-flex align-items-center mb-3">
                                            <Link to="#" className="call-icon d-flex justify-content-center align-items-center text-white bg-primary rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#new-call">
                                                <i className="ti ti-phone-plus fs-16"></i>
                                            </Link>
                                            <div className="dropdown">
                                                <Link to="#" data-bs-toggle="dropdown" className="fs-16 text-default">
                                                    <i className="ti ti-dots-vertical"></i>
                                                </Link>
                                                <ul className="dropdown-menu p-3">
                                                    <li>
                                                        <Link to="#" className="dropdown-item d-flex align-items-center">
                                                            <span><i className="ti ti-phone-x"></i></span>
                                                            Clear Call Log
                                                        </Link>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                               
                                    
                                    <div className="search-wrap">
                                        <form action="#">
                                            <div className="input-group">
                                                <input type="text" className="form-control" placeholder="Search" />
                                                <span className="input-group-text"><i className="ti ti-search"></i></span>
                                            </div>
                                        </form>
                                    </div>
                                     
                                </div>       
        
                                <div className="sidebar-body chat-body">
                                   
                                    
                                    <div className="dropdown mb-3">
                                        <Link to="#" className="text-default d-flex align-items-center fs-16" data-bs-toggle="dropdown" aria-expanded="false">
                                            <h5 className="me-2">All Calls</h5><i className="ti ti-chevron-down"></i></Link>
                                        <ul className="dropdown-menu dropdown-menu p-3">
                                            <li><Link className="dropdown-item" to="/all-calls"><i className="ti ti-phone me-2"></i>All Calls</Link></li>
                                            <li><Link className="dropdown-item" to="/audio-calls"><i className="ti ti-phone-check me-2"></i>Audio Calls</Link></li>
                                            <li><Link className="dropdown-item" to="/video-calls"><i className="ti ti-video me-2"></i>Video Calls</Link></li>
                                        </ul>
                                    </div>
                                    
        
                                    <div className="chat-users-wrap">
                                        <div className="chat-list">
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Edward Lietz</h6>
                                                        <p><i className="ti ti-phone-outgoing text-purple me-2"></i>20 Min Ago</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">08m 12s</span>
                                                        <div>
                                                            <i className="ti ti-phone-call text-pink"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                        
                                        </div> 
                                        <div className="chat-list">
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6 className="">Mark Villiams</h6>
                                                        <p className="fs-14">
                                                            <i className="ti ti-phone-incoming me-2 fs-14 text-success"></i>
                                                            20 Min Ago
                                                        </p>
                                                    </div>
                                                    <div className="chat-user ">
                                                        <span className="mb-2">08m 12s</span>
                                                        <div className="d-flex justify-content-end">
                                                            <i className="ti ti-phone-call text-pink"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                            
                                        </div>   
                                        <div className="chat-list">
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Federico Wells</h6>
                                                        <p><i className="ti ti-video-off text-danger me-2"></i>20 Min Ago</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">08m 12s</span>
                                                        <div>
                                                            <i className="ti ti-video text-pink"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                       
                                        </div>  
                                        <div className="chat-list">
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Clyde Smith</h6>
                                                        <p><i className="ti ti-phone-outgoing text-purple me-2"></i>20 Min Ago</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">08m 12s</span>
                                                        <div>
                                                            <i className="ti ti-phone-call text-pink"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                        
                                        </div>  
                                        <div className="chat-list">
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Carla Jenkins</h6>
                                                        <p><i className="ti ti-video text-success me-2"></i>20 Min Ago</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">08m 12s</span>
                                                        <div>
                                                            <i className="ti ti-video text-pink"></i>
                                                        </div>
                                                    </div>   
                                                </div>
                                            </Link>                         
                                        </div> 
                                        <div className="chat-list"> 
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Sarika Jain</h6>
                                                        <p><i className="ti ti-phone-off text-danger me-2"></i>20 Min Ago</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">08m 12s</span>
                                                        <div>
                                                            <i className="ti ti-phone-call text-pink"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                         
                                        </div>    
                                        <div className="chat-list">
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg bg-purple offline avatar-rounded me-2">
                                                    <span className="avatar-title fs-14 fw-medium">AG</span>
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Amfr_boys_Group</h6>
                                                        <p><i className="ti ti-video-minus text-purple me-2"></i>20 Min Ago</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">08m 12s</span>
                                                        <div>
                                                            <i className="ti ti-video text-pink"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                        
                                        </div> 
                                        <div className="chat-list"> 
                                            <Link to="/all-calls" className="chat-user-list">
                                                <div className="avatar avatar-lg online me-2">
                                                    <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                </div>
                                                <div className="chat-user-info">
                                                    <div className="chat-user-msg">
                                                        <h6>Wilbur Martinez</h6>
                                                        <p><i className="ti ti-phone-off text-danger me-2"></i>20 Min Ago</p>
                                                    </div>
                                                    <div className="chat-user-time">
                                                        <span className="time">08m 12s</span>
                                                        <div>
                                                            <i className="ti ti-phone-call text-pink"></i>
                                                        </div>
                                                    </div>    
                                                </div>
                                            </Link>                         
                                        </div>   
                                    </div>
                                </div>
        
                            </div>
        
                        </div>
                    </div>
                    

                    
                    <div className="tab-pane fade" id="setting-menu">
                            
                            <div className="sidebar-content active slimscroll">
                                <div className="slimscroll">
                                    <div className="chat-search-header">                            
                                        <div className="header-title d-flex align-items-center justify-content-between">
                                            <h4 className="mb-3">Settings</h4>
                                        </div>
                                
                                        
                                        <div className="search-wrap">
                                            <form action="#">
                                                <div className="input-group">
                                                    <input type="text" className="form-control" placeholder="Search Settings" />
                                                    <span className="input-group-text"><i className="ti ti-search"></i></span>
                                                </div>
                                            </form>
                                        </div>
                                         
                                    </div>   

                                    <div className="sidebar-body chat-body">
                                    
                                        
                                        <div className="content-wrapper">
                                            <h5 className="sub-title">Account</h5>
                                            <div className="chat-file">
                                                <div className="file-item">
                                                    <div className="accordion accordion-flush chat-accordion" id="account-setting">
                                                        <div className="accordion-item others">
                                                            <h2 className="accordion-header">
                                                                <Link to="#" className="accordion-button" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse" aria-expanded="true" aria-controls="chatuser-collapse">
                                                                    <i className="ti ti-user me-2"></i>Profile Info
                                                                </Link>
                                                            </h2>
                                                            <div id="chatuser-collapse" className="accordion-collapse collapse show" data-bs-parent="#account-setting">
                                                                <div className="accordion-body">
                                                                    <div>
                                                                        <div className="d-flex justify-content-center align-items-center">
                                                                            <span className="set-pro avatar avatar-xxl rounded-circle mb-3 p-1">
                                                                                <img src="/assets/img/profiles/avatar-16.jpg" className="rounded-circle" alt="user" />
                                                                                <span className="add avatar avatar-sm d-flex justify-content-center align-items-center"><i className="ti ti-plus rounded-circle d-flex justify-content-center align-items-center"></i></span>
                                                                            </span>
                                                                        </div>
                                                                        <div className="row">
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="First Name" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-user"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="Last Name" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-user"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="Gender" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-user-star"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control datetimepicker" placeholder="Date of birth" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-calendar-event"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="Country" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-map-2"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="form-item d-flex justify-content-between mb-3">
                                                                                    <textarea className="form-control" placeholder="About" rows="3"></textarea>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12 d-flex">
                                                                                <Link to="#" className="btn btn-primary flex-fill"><i className="ti ti-device-floppy me-2"></i>Save Changes</Link>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="accordion-item others mb-3">
                                                            <h2 className="accordion-header">
                                                                <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#social-id" aria-expanded="false" aria-controls="social-id">
                                                                    <i className="ti ti-social me-2"></i>Social Profiles
                                                                </Link>
                                                            </h2>
                                                            <div id="social-id" className="accordion-collapse collapse" data-bs-parent="#account-setting">
                                                                <div className="accordion-body">
                                                                    <div className="chat-video">
                                                                        <div className="row">
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="Facebook" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-brand-facebook"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="Google" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-brand-google"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="Twitter" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-brand-twitter"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="Linkedin" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-brand-linkedin"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3 position-relative">
                                                                                    <input type="text" value="" className="form-control" placeholder="youtube" />
                                                                                    <span className="icon-addon">
                                                                                        <i className="ti ti-brand-youtube"></i>
                                                                                    </span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12 d-flex">
                                                                                <Link to="#" className="btn btn-primary flex-fill"><i className="ti ti-device-floppy me-2"></i>Save Changes</Link>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <h6 className="fs-14"><Link to="#"><i className="ti ti-lock-square text-gray me-2"></i>Screen Lock</Link></h6>
                                                            <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                <input className="form-check-input" type="checkbox" role="switch" />
                                                        </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        

                                        
                                        <div className="content-wrapper">
                                            <h5 className="sub-title">Security</h5>
                                            <div className="chat-file">
                                                <div className="file-item">
                                                    <div className="accordion accordion-flush chat-accordion" id="pwd-setting">
                                                        <div className="accordion-item others mb-3">
                                                            <h2 className="accordion-header">
                                                                <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#set-pwd" aria-expanded="false" aria-controls="set-pwd">
                                                                    <i className="ti ti-key me-2"></i>Password
                                                                </Link>
                                                            </h2>
                                                            <div id="set-pwd" className="accordion-collapse collapse" data-bs-parent="#pwd-setting">
                                                                <div className="accordion-body">
                                                                    <div className="">
                                                                        <div className="row">
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3">
                                                                                    <input type="password" className="pass-input form-control" placeholder="Old Password" />
                                                                                    <span className="ti toggle-password ti-eye-off"></span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3">
                                                                                    <input type="password" className="pass-inputs form-control" placeholder="New Password" />
                                                                                    <span className="ti toggle-passwords ti-eye-off"></span>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12">
                                                                                <div className="input-icon mb-3">
                                                                                    <input type="password" className="conform-pass-input form-control" placeholder="Confirmed Password" />
                                                                                    <span className="ti conform-toggle-password ti-eye-off"></span>
                                                                                </div>
                                                                            </div>
                                                                                <div className="col-lg-12 d-flex">
                                                                                    <Link to="#" className="btn btn-primary flex-fill"><i className="ti ti-device-floppy me-2"></i>Save Changes</Link>
                                                                                </div>
                                                                            </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <h6 className="fs-14"><Link to="#"><i className="ti ti-shield text-gray me-2"></i>Two Factor Authentication</Link></h6>
                                                            <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                <input className="form-check-input" type="checkbox" role="switch" />
                                                        </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        

                                        
                                        <div className="content-wrapper">
                                            <h5 className="sub-title">Privacy</h5>
                                            <div className="chat-file">
                                                <div className="file-item ">
                                                    <div className="accordion accordion-flush chat-accordion" id="privacy-setting">
                                                        <div className="mb-3">
                                                            <div className="accordion-item  border-0">
                                                                <h2 className="accordion-header others border-bottom">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3" aria-expanded="true" aria-controls="chatuser-collapse3">
                                                                        <i className="ti ti-mood-smile me-2"></i>Profile Info
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body pb-0">
                                                                        <div>
                                                                            <div className="row">
                                                                                <div className="col-lg-12">
                                                                                    <select className="form-select">
                                                                                        <option>Everyone</option>
                                                                                        <option>Except</option>
                                                                                    </select>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item  border-0">
                                                                <h2 className="accordion-header others border-bottom">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3-1" aria-expanded="true" aria-controls="chatuser-collapse3-1">
                                                                        <i className="ti ti-eye me-2"></i>Last Seen
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3-1" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body pb-0">
                                                                        <div>
                                                                            <div className="row">
                                                                                <div className="col-lg-12">
                                                                                    <select className="form-select">
                                                                                        <option>Everyone</option>
                                                                                        <option>Except</option>
                                                                                    </select>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item border-0">
                                                                <h2 className="accordion-header others border-bottom">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3-2" aria-expanded="true" aria-controls="chatuser-collapse3-2">
                                                                        <i className="ti ti-users-group me-2"></i>Groups
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3-2" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body pb-0">
                                                                        <div>
                                                                            <div className="row">
                                                                                <div className="col-lg-12">
                                                                                    <select className="form-select">
                                                                                        <option>Everyone</option>
                                                                                        <option>Except</option>
                                                                                    </select>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item border-0">
                                                                <h2 className="accordion-header others border-bottom">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3-3" aria-expanded="true" aria-controls="chatuser-collapse3-3">
                                                                        <i className="ti ti-circle-dot me-2"></i>Status
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3-3" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body pb-0">
                                                                        <div>
                                                                            <div className="row">
                                                                                <div className="col-lg-12">
                                                                                    <select className="form-select mb-3">
                                                                                        <option>Everyone</option>
                                                                                        <option>Except</option>
                                                                                    </select>
                                                                                </div>
                                                                                <div className="col-lg-12 d-flex">
                                                                                    <Link to="#" className="btn btn-primary flex-fill mb-3"><i className="ti ti-device-floppy me-2"></i>Save Changes</Link>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                
                                                            </div>  
                                                        </div>
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <h6 className="fs-14"><Link to="#"><i className="ti ti-checks text-gray me-2"></i>Read Receipients</Link></h6>
                                                            <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                <input className="form-check-input" type="checkbox" role="switch" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        

                                        
                                        <div className="content-wrapper">
                                            <h5 className="sub-title">Chat</h5>
                                            <div className="chat-file">
                                                <div className="file-item ">
                                                    <div className="accordion accordion-flush chat-accordion" id="chat-setting">
                                                        <div className="border-0 profile-list mb-3">
                                                            <div className="accordion-item border-0 border-bottom">
                                                                <h2 className="accordion-header border-0">
                                                                    <Link to="#" className="accordion-button border-0 collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse4" aria-expanded="true" aria-controls="chatuser-collapse4">
                                                                        <i className="ti ti-photo me-2"></i>Background Images
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse4" className="accordion-collapse border-0 collapse " data-bs-parent="#chat-setting">
                                                                    <div className="accordion-body border-0 pb-0">
                                                                        <div className="chat-user-photo">
                                                                            <div className="chat-img contact-gallery mb-3">
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-01.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/imggallery/gallery-01.html" title="Demo 01"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-02.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/img/gallery/gallery-02.jpg" title="Demo 02"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-03.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/img/gallery/gallery-03.jpg" title="Demo 03"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-04.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/img/gallery/gallery-04.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-05.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/img/gallery/gallery-05.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-06.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/img/gallery/gallery-06.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-07.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/img/gallery/gallery-07.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-08.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" href="/assets/img/gallery/gallery-08.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                            <div className="col-lg-12 d-flex">
                                                                                <Link to="#" className="btn btn-primary flex-fill mb-3"><i className="ti ti-device-floppy me-2"></i>Save Changes</Link>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="d-flex justify-content-between profile-list align-items-center border-bottom pb-3 mb-3">
                                                            <h6 className="fs-14"><Link to="#"><i className="ti ti-clear-all text-gray me-2 "></i>Clear All Chat</Link></h6>
                                                            <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                <input className="form-check-input" type="checkbox" role="switch" />
                                                        </div>
                                                        </div>
                                                        <div className="d-flex justify-content-between align-items-center profile-list border-bottom pb-3 mb-3">
                                                            <h6 className="fs-14"><Link to="#"><i className="ti ti-trash text-gray me-2 "></i>Delete All Chat</Link></h6>
                                                            <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                <input className="form-check-input" type="checkbox" role="switch" />
                                                        </div>
                                                        </div>
                                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                                            <h6 className="fs-14"><Link to="#"><i className="ti ti-restore text-gray me-2 "></i>Chat Backup</Link></h6>
                                                            <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                <input className="form-check-input" type="checkbox" role="switch" />
                                                        </div>
                                                        </div>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                        </div>
                                        

                                        
                                        <div className="content-wrapper">
                                            <h5 className="sub-title">Notifications</h5>
                                            <div className="chat-file">
                                                <div className="file-item ">
                                                    <div className="card">
                                                        <div className="card-body">
                                                            <div className="d-flex justify-content-between align-items-center profile-list border-bottom pb-3 mb-3">
                                                                <h6 className="fs-14"><Link to="#"><i className="ti ti-message text-gray me-2 "></i>Message Notifications</Link></h6>
                                                                <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                    <input className="form-check-input" type="checkbox" role="switch" />
                                                            </div>
                                                            </div>
                                                            <div className="d-flex justify-content-between align-items-center profile-list border-bottom pb-3 mb-3">
                                                                <h6 className="fs-14"><Link to="#"><i className="ti ti-trash text-gray me-2 "></i>Show Previews</Link></h6>
                                                                <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                    <input className="form-check-input" type="checkbox" role="switch" />
                                                            </div>
                                                            </div>
                                                            <div className="d-flex justify-content-between align-items-center profile-list border-bottom pb-3 mb-3">
                                                                <h6 className="fs-14"><Link to="#"><i className="ti ti-mood-smile text-gray me-2 "></i>Show Reaction Notifications</Link></h6>
                                                                <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                    <input className="form-check-input" type="checkbox" role="switch" />
                                                            </div>
                                                            </div>
                                                            <div className="d-flex justify-content-between align-items-center ">
                                                                <h6 className="fs-14"><Link to="#"><i className="ti ti-bell-ringing text-gray me-2 "></i>Notification Sound</Link></h6>
                                                                <div className="form-check form-switch d-flex justify-content-end align-items-center">
                                                                    <input className="form-check-input" type="checkbox" role="switch" />
                                                            </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        

                                        
                                        <div className="content-wrapper">
                                            <h5 className="sub-title">Language</h5>
                                            <div className="chat-file">
                                                <div className="file-item ">
                                                    <div className="accordion accordion-flush chat-accordion" id="language-setting">
                                                        <div>
                                                            <div className="accordion-item border-0">
                                                                <h2 className="accordion-header">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse5" aria-expanded="false" aria-controls="chatuser-collapse5">
                                                                        <i className="ti ti-language me-2"></i>Language
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse5" className="accordion-collapse collapse " data-bs-parent="#Language-setting">
                                                                    <div className="accordion-body">
                                                                        <div>
                                                                            <div className="row">
                                                                                <div className="col-lg-12">
                                                                                    <select className="form-select">
                                                                                        <option>English</option>
                                                                                        <option>French</option>
                                                                                    </select>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        

                                        
                                        <div className="content-wrapper">
                                            <h5 className="sub-title">Manage Device</h5>
                                            <div className="chat-file">
                                                <div className="file-item ">
                                                    <div className="accordion accordion-flush chat-accordion" id="device-setting">
                                                        <div>
                                                            <div className="accordion-item border-0">
                                                                <h2 className="accordion-header">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse6" aria-expanded="false" aria-controls="chatuser-collapse6">
                                                                        <i className="ti ti-eye me-2"></i>Device History
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse6" className="accordion-collapse collapse " data-bs-parent="#device-setting">
                                                                    <div className="accordion-body">
                                                                        <div className="device-option">
                                                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                                                <div className="d-flex align-items-center">
                                                                                    <span className="device-icon d-flex justify-content-center align-items-center bg-transparent-dark rounded-circle me-2">
                                                                                        <i className="ti ti-device-laptop"></i>
                                                                                    </span>
                                                                                    <div>
                                                                                        <h6 className="fs-16">Mac OS Safari 15.1</h6>
                                                                                        <span className="fs-16">13 Jul 2024 at 03:15 PM</span>
                                                                                    </div> 
                                                                                </div>
                                                                                <div className="d-flex justify-content-end align-items-center">
                                                                                    <div className="form-check">
                                                                                        <input className="form-check-input" type="radio" name="mute" checked="" />
                                                                                    </div>
                                                                                    <Link to="#"><i className="ti ti-trash fs-16"></i></Link>
                                                                                </div>
                                                                            </div>
                                                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                                                <div className="d-flex align-items-center">
                                                                                    <span className="device-icon d-flex justify-content-center align-items-center bg-transparent-dark rounded-circle me-2">
                                                                                        <i className="ti ti-device-laptop"></i>
                                                                                    </span>
                                                                                    <div>
                                                                                        <h6 className="fs-16">Windows 11 Mozilla Firefox</h6>
                                                                                        <span className="fs-16">06 Jul 2024 at 09:30 AM</span>
                                                                                    </div> 
                                                                                </div>
                                                                                <div className="d-flex justify-content-end align-items-center">
                                                                                    <div className="form-check">
                                                                                        <input className="form-check-input" type="radio" name="mute" />
                                                                                    </div>
                                                                                    <Link to="#"><i className="ti ti-trash fs-16"></i></Link>
                                                                                </div>
                                                                            </div>
                                                                            <div className="d-flex justify-content-between align-items-center mb-3">
                                                                                <div className="d-flex align-items-center">
                                                                                    <span className="device-icon d-flex justify-content-center align-items-center bg-transparent-dark rounded-circle me-2">
                                                                                        <i className="ti ti-device-mobile"></i>
                                                                                    </span>
                                                                                    <div>
                                                                                        <h6 className="fs-16">IOS Safari 15.1</h6>
                                                                                        <span className="fs-16">28 Jun 2024 at 04:00 PM</span>
                                                                                    </div> 
                                                                                </div>
                                                                                <div className="d-flex justify-content-end align-items-center">
                                                                                    <div className="form-check">
                                                                                        <input className="form-check-input" type="radio" name="mute" />
                                                                                    </div>
                                                                                    <Link to="#"><i className="ti ti-trash fs-16"></i></Link>
                                                                                </div>
                                                                            </div>
                                                                            <div className="d-flex">
                                                                                <Link to="#" className="btn btn-primary flex-fill"><i className="ti ti-logout-2 me-2"></i>Logout From All Devices</Link>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        

                                        
                                        <div className="content-wrapper mb-0">
                                            <h5 className="sub-title">Others</h5>
                                            <div className="card mb-0">
                                                <div className="card-body list-group profile-item">
                                                        <div className="accordion accordion-flush chat-accordion list-group-item" id="other-term">
                                                            <div className="accordion-item w-100">
                                                                <h2 className="accordion-header">
                                                                    <Link to="#" className="accordion-button py-0 collapsed" data-bs-toggle="collapse" data-bs-target="#terms" aria-expanded="false" aria-controls="terms">
                                                                        <i className="ti ti-file-text me-2"></i>Terms &amp; Conditions
                                                                    </Link>
                                                                </h2>
                                                                <div id="terms" className="accordion-collapse collapse" data-bs-parent="#other-term">
                                                                    <div className="accordion-body p-0 pt-3">
                                                                        <textarea className="form-control"></textarea>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="accordion accordion-flush chat-accordion list-group-item" id="other-policy">
                                                            <div className="accordion-item w-100">
                                                                <h2 className="accordion-header">
                                                                    <Link to="#" className="accordion-button py-0 collapsed" data-bs-toggle="collapse" data-bs-target="#privacy" aria-expanded="false" aria-controls="privacy">
                                                                        <i className="ti ti-file-text me-2"></i>Privacy Policy
                                                                    </Link>
                                                                </h2>
                                                                <div id="privacy" className="accordion-collapse collapse" data-bs-parent="#other-policy">
                                                                    <div className="accordion-body p-0 pt-3">
                                                                        <textarea className="form-control"></textarea>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#block-user">
                                                            <div className="profile-info">
                                                                <h6><i className="ti ti-ban text-gray me-2"></i>Blocked User</h6>
                                                            </div>
                                                            <div>
                                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                                            </div>
                                                        </Link>
                                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#mute-user">
                                                            <div className="profile-info">
                                                                <h6><i className="ti ti-volume-off text-gray me-2"></i>Mute User</h6>
                                                            </div>
                                                            <div>
                                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                                            </div>
                                                        </Link>
                                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#delete-account">
                                                            <div className="profile-info">
                                                                <h6><i className="ti ti-trash-x text-gray me-2"></i>Delete Account</h6>
                                                            </div>
                                                            <div>
                                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                                            </div>
                                                        </Link>
                                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#acc-logout">
                                                            <div className="profile-info">
                                                                <h6><i className="ti ti-logout text-gray me-2"></i>Logout</h6>
                                                            </div>
                                                            <div>
                                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                                            </div>
                                                        </Link>
                                                </div>
                                            </div>
                                        </div>
                                        

                                    </div>

                                </div>

                            </div>
                            
                    </div>
                    
                    
                </div>
            </div> */}



                <div className="chat chat-messages show status-msg justify-content-center">
                    <div className="user-status-group">
                        <div className="d-xl-none">
                            <Link className="text-muted chat-close mb-3 d-block" to="#">
                                <i className="fas fa-arrow-left me-2"></i>Back
                            </Link>
                        </div>

                        <div className="user-stories-box ">
                            <div className="inner-popup ">
                                <div id="carouselIndicators" className="carousel slide slider" data-bs-ride="carousel">

                                    <div className="status-user-blk">
                                        <div className="user-details">
                                            <div className="avatar avatar-lg me-2">
                                                <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="user-online">
                                                <h5>My Status</h5>
                                                <span>Today at 7:15 AM</span>
                                            </div>
                                        </div>
                                        <div className="status-voice-group ">
                                            <Link href="javascript:;" className="status-pause me-4"><i className="ti ti-player-pause"></i></Link>
                                            <Link href="javascript:;" className="text-white me-2 fs-24"><i className="ti ti-volume"></i></Link>
                                            <Link href="javascript:;" className="text-white fs-24"><i className="ti ti-maximize"></i></Link>

                                        </div>
                                    </div>
                                    <ol className="carousel-indicators">
                                        <li data-bs-target="#carouselIndicators" data-bs-slide-to="0" className="active"></li>
                                        <li data-bs-target="#carouselIndicators" data-bs-slide-to="1"></li>
                                        <li data-bs-target="#carouselIndicators" data-bs-slide-to="2"></li>
                                        <li data-bs-target="#carouselIndicators" data-bs-slide-to="3"></li>
                                        <li data-bs-target="#carouselIndicators" data-bs-slide-to="4"></li>
                                    </ol>
                                    <div className="carousel-inner status_slider" role="listbox">

                                        <div id="target" className="carousel-item active">
                                            <img src="/assets/img/status/status-01.jpg" alt="Image" />
                                        </div>
                                        <div className="carousel-item">
                                            <img src="/assets/img/status/status-02.jpg" alt="Image" />
                                        </div>
                                        <div className="carousel-item">
                                            <img src="/assets/img/status/status-03.jpg" alt="Image" />
                                        </div>
                                        <div className="carousel-item">
                                            <img src="/assets/img/status/status-04.jpg" alt="Image" />
                                        </div>
                                        <div className="carousel-item">
                                            <img src="/assets/img/status/status-05.jpg" alt="Image" />
                                        </div>
                                    </div>
                                    <Link className="view-status-list br-8 py-1 px-2 position-absolute" to="#" data-bs-toggle="modal" data-bs-target="#view-status">
                                        <i className="ti ti-eye-check me-2"></i>
                                        <span className="text-gray-9">25</span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>


            </div>



            <div className="modal fade" id="view-status">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Status Viewed</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/my-status.html">
                                <div className="contact-scroll contact-select">
                                    <div className="contact-user d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="ms-2">
                                                <h6>Edward Lietz</h6>
                                                <p>App Developer</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-user d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="ms-2">
                                                <h6>Sarika Jain</h6>
                                                <p>UI/UX Designer</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-user d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="ms-2">
                                                <h6>Clyde Smith</h6>
                                                <p>Web Developer</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="contact-user d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="ms-2">
                                                <h6>Carla Jenkins</h6>
                                                <p>Business Analyst</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="new-status">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Add New Status</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="file-drop mb-4">
                                <form action="#" className="dropzone dz-clickable drag-and-drop-block  d-flex align-items-center justify-content-center mb-3">
                                    <div className="text-center">
                                        <img src="/assets/img/icons/drag-file.svg" className="mb-2" alt="upload" />
                                        <p className="text-gray-9 mb-2 fw-semibold">Drag &amp; drop your files here or choose file</p>
                                        <span className="text-gray-9 d-block">Maximum size: 50MB</span>
                                    </div>
                                </form>
                            </div>
                            <div className="row g-3">
                                <div className="col-6">
                                    <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                </div>
                                <div className="col-6">
                                    <button type="button" data-bs-toggle="modal" data-bs-target="#upload-file-image" className="btn btn-primary w-100">Next</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="modal fade" id="upload-file-image">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Add New Status</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body chat">

                            <div className="row">
                                <div className="col-md-12">
                                    <div className="drag-and-drop-block status-view p-3 mb-3">
                                        <img src="/assets/img/status/status-01.jpg" className="status-preview" alt="upload" />
                                    </div>

                                </div>

                            </div>
                            <div className="chat-footer">
                                <div className="footer-form">
                                    <div className="chat-footer-wrap">
                                        <div className="form-item">
                                            <Link to="#" className="action-circle"><i className="ti ti-microphone"></i></Link>
                                        </div>
                                        <div className="form-wrap">
                                            <input type="text" className="form-control" placeholder="Type Your Message" />
                                        </div>
                                        <div className="form-item emoj-action-foot">
                                            <Link to="#" className="action-circle"><i className="ti ti-mood-smile"></i></Link>
                                            <div className="emoj-group-list-foot down-emoji-circle">
                                                <ul>
                                                    <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                    <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                    <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                    <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                    <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                    <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="form-item">
                                            <Link to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <div className="dropdown-menu dropdown-menu-end p-3">
                                                <Link to="#" className="dropdown-item "><span><i className="ti ti-file-text"></i></span>Document</Link>
                                                <Link to="#" className="dropdown-item"><span><i className="ti ti-camera-selfie"></i></span>Camera</Link>
                                                <Link to="#" className="dropdown-item"><span><i className="ti ti-photo-up"></i></span>Gallery</Link>
                                                <Link to="#" className="dropdown-item"><span><i className="ti ti-music"></i></span>Audio</Link>
                                                <Link to="#" className="dropdown-item"><span><i className="ti ti-map-pin-share"></i></span>Location</Link>
                                                <Link to="#" className="dropdown-item"><span><i className="ti ti-user-check"></i></span>Contact</Link>
                                            </div>
                                        </div>
                                        <div className="form-btn">
                                            <Link className="btn btn-primary" to="/user-status">
                                                <i className="ti ti-send"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="modal fade" id="mute-user">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Muted User</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="link-item mb-3">
                                    <input type="text" className="form-control border-0" placeholder="Search For Muted Users " />
                                    <span className="input-group-text"><i className="ti ti-search"></i></span>
                                </div>
                                <h6 className="mb-3 fs-16">Muted User</h6>
                                <div className="mb-3">
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-lg me-2">
                                                        <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="" />
                                                    </span>
                                                    <div>
                                                        <h6>Aaryian Jose</h6>
                                                        <span className="fs-14">App Developer</span>
                                                    </div>
                                                </div>
                                                <Link to="#" className="btn btn-outline-primary">Unmute</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-lg me-2">
                                                        <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="" />
                                                    </span>
                                                    <div>
                                                        <h6>Sarika Jain</h6>
                                                        <span className="fs-14">UI/UX Designer</span>
                                                    </div>
                                                </div>
                                                <Link to="#" className="btn btn-outline-primary">Unmute</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-lg me-2">
                                                        <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="" />
                                                    </span>
                                                    <div>
                                                        <h6>Clyde Smith</h6>
                                                        <span className="fs-14">Web Developer</span>
                                                    </div>
                                                </div>
                                                <Link to="#" className="btn btn-outline-primary">Unmute</Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="card">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex align-items-center">
                                                    <span className="avatar avatar-lg me-2">
                                                        <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="" />
                                                    </span>
                                                    <div>
                                                        <h6>Carla Jenkins</h6>
                                                        <span className="fs-14">Business Analyst</span>
                                                    </div>
                                                </div>
                                                <Link to="#" className="btn btn-outline-primary">Unmute</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="delete-account">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Delete Account</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="block-wrap mb-3">
                                    <h6 className="fs-16">Are you sure you want to delete your account? </h6>
                                    <p className="text-grya-9">
                                        This action is irreversible and all your data will be permanently deleted.
                                    </p>
                                </div>
                                <div className="mb-3">
                                    <ul>
                                        <li className="d-flex align-items-center fs-16 mb-2">
                                            <i className="ti ti-arrow-badge-right me-2 fs-20 text-primary"></i>
                                            Delete your account info and profile photo
                                        </li>
                                        <li className="d-flex align-items-center fs-16 mb-2">
                                            <i className="ti ti-arrow-badge-right me-2 fs-20 text-primary"></i>
                                            Delete you from all dreamschat groups
                                        </li>
                                        <li className="d-flex fs-16 mb-2">
                                            <i className="ti ti-arrow-badge-right me-2 fs-20 text-primary"></i>
                                            Delete your message history on this phone and your icloud backup
                                        </li>
                                    </ul>
                                </div>
                                <div className="d-flex mb-3">
                                    <div>
                                        <input type="checkbox" className="me-2" />
                                    </div>
                                    <div>
                                        <p className="text-grya-9">
                                            I understand that deleting my account is irreversible and all my data will be permanently deleted.
                                        </p>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Delete</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="acc-logout">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Logout</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="block-wrap text-center mb-3">
                                    <span className="user-icon mb-3 mx-auto bg-transparent-danger">
                                        <i className="ti ti-logout text-danger"></i>
                                    </span>
                                    <p className="text-grya-9">Are you sure you want to logout? </p>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Logout</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>


        </>
    );
};

export default MyStatus;