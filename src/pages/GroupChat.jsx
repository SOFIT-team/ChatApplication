import React from 'react';
import { Link } from 'react-router-dom';

const GroupChat = () => {
    return (
        <>



            {/* <div className="sidebar-menu">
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
                                <Link to="#" className="active" data-bs-toggle="tab" data-bs-target="#group-menu">
                                    <i className="ti ti-users-group"></i>
                                </Link>
                            </li>
                            <li data-bs-toggle="tooltip" data-bs-placement="right" data-bs-original-title="Status" data-bs-custom-className="tooltip-primary">
                                <Link to="/status" className="">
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
            
		
            
            <div className="sidebar-group">

                <div className="tab-content">
                    
                    <div className="tab-pane fade " id="chat-menu">

                        
                        <div id="chats" className="sidebar-content active slimscroll">
        
                            <div className="slimscroll">
        
                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Chats</h4>
                                        <div className="d-flex align-items-center mb-3">
                                            <Link to="#" data-bs-toggle="modal" data-bs-target="#new-chat" className="add-icon btn btn-primary p-0 d-flex align-items-center justify-content-center fs-16 me-2"><i className="ti ti-plus"></i></Link>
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
                                            <Link to="#" data-bs-toggle="modal" data-bs-target="#add-contact" className="add-icon btn btn-primary p-0 d-flex align-items-center justify-content-center fs-16 me-2"><i className="ti ti-plus"></i></Link>
                                        </div>
                                    </div>
                            
                                    
                                    <div className="search-wrap">
                                        <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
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
                                                        <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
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
                    

                    
                    <div className="tab-pane active show  fade" id="group-menu">

                        
                        <div className="sidebar-content active slimscroll">
        
                            <div className="slimscroll">
        
                                <div className="chat-search-header">                            
                                    <div className="header-title d-flex align-items-center justify-content-between">
                                        <h4 className="mb-3">Group</h4>
                                        <div className="d-flex align-items-center mb-3">
                                            <Link to="#" data-bs-toggle="modal" data-bs-target="#new-group" className="add-icon btn btn-primary p-0 d-flex align-items-center justify-content-center fs-16 me-2"><i className="ti ti-plus"></i></Link>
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
                                                            <span><i className="ti ti-phone-x me-2"></i></span>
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
        
                                <div className="sidebar-body chat-body" id="chatsidebar1">
                                   
                                    
                                    <div className="d-flex  align-items-center mb-3">
                                    <h5 className="chat-title2 me-2">All Calls</h5>
                                    <div className="dropdown">
                                        <Link to="#" className="text-default fs-16" data-bs-toggle="dropdown" aria-expanded="false"><i className="ti ti-chevron-down"></i></Link>
                                        <ul className=" dropdown-menu dropdown-menu-end p-3" id="innerTab1" role="tablist">
                                            <li role="presentation">
                                                <Link className="dropdown-item active" id="all-calls-tab" data-bs-toggle="tab" href="#all-calls" role="tab" aria-controls="all-calls" aria-selected="true" onClick={() => {}} >All Calls</Link>
                                            </li>
                                            <li role="presentation">
                                                <Link className="dropdown-item" id="audio-calls-tab" data-bs-toggle="tab" href="#audio-calls" role="tab" aria-controls="audio-calls" aria-selected="false" onClick={() => {}} >Audio Calls</Link>
                                            </li>
                                            <li role="presentation">
                                                <Link className="dropdown-item" id="video-calls-tab" data-bs-toggle="tab" href="#video-calls" role="tab" aria-controls="video-calls" aria-selected="false" onClick={() => {}} >Video Calls</Link>
                                            </li>
                                        </ul>
                                    </div>
                                    </div>
                                    
                                    <div className="tab-content" id="callTabContent">
                                    <div className="tab-pane fade show active" id="all-calls" role="tabpanel" aria-labelledby="all-calls-tab">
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
                                    <div className="tab-pane fade" id="audio-calls" role="tabpanel" aria-labelledby="audio-calls-tab">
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
                                                    <div className="avatar avatar-lg bg-purple avatar-rounded me-2">
                                                        <span className="avatar-title fs-14 fw-medium">AG</span>
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Amfr_boys_Group</h6>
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
                                    <div className="tab-pane fade" id="video-calls" role="tabpanel" aria-labelledby="video-calls-tab">
                                        <div className="chat-users-wrap">
                                            <div className="chat-list">
                                                <Link to="/all-calls" className="chat-user-list">
                                                    <div className="avatar avatar-lg online me-2">
                                                        <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Edward Lietz</h6>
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
                                                        <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6 className="">Mark Villiams</h6>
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
                                                    <div className="avatar avatar-lg bg-purple avatar-rounded me-2">
                                                        <span className="avatar-title fs-14 fw-medium">AG</span>
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Amfr_boys_Group</h6>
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
                                                        <img src="/assets/img/profiles/avatar-10.jpg" className="rounded-circle" alt="image" />
                                                    </div>
                                                    <div className="chat-user-info">
                                                        <div className="chat-user-msg">
                                                            <h6>Wilbur Martinez</h6>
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
                                        </div>
                                    </div>
                                    </div>
                                </div>
        
                            </div>
        
                        </div>
                    </div>
                    

                    
                    <div className="tab-pane fade " id="setting-menu">
                            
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
                                                <div className="file-item action-wrap">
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
                                                            <div className="accordion-item border-0 border-bottom">
                                                                <h2 className="accordion-header others border-bottom">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3" aria-expanded="true" aria-controls="chatuser-collapse3">
                                                                        <i className="ti ti-mood-smile me-2"></i>Profile Info
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body">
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
                                                            <div className="accordion-item border-0 border-bottom">
                                                                <h2 className="accordion-header others">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3-1" aria-expanded="true" aria-controls="chatuser-collapse3-1">
                                                                        <i className="ti ti-eye me-2"></i>Last Seen
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3-1" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body">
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
                                                            <div className="accordion-item border-0 border-bottom">
                                                                <h2 className="accordion-header others">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3-2" aria-expanded="true" aria-controls="chatuser-collapse3-2">
                                                                        <i className="ti ti-users-group me-2"></i>Groups
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3-2" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body">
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
                                                            <div className="accordion-item border-0 border-bottom">
                                                                <h2 className="accordion-header others">
                                                                    <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse3-3" aria-expanded="true" aria-controls="chatuser-collapse3-3">
                                                                        <i className="ti ti-circle-dot me-2"></i>Status
                                                                    </Link>
                                                                </h2>
                                                                <div id="chatuser-collapse3-3" className="accordion-collapse collapse " data-bs-parent="#privacy-setting">
                                                                    <div className="accordion-body">
                                                                        <div>
                                                                            <div className="row">
                                                                                <div className="col-lg-12">
                                                                                    <select className="form-select mb-3">
                                                                                        <option>Everyone</option>
                                                                                        <option>Except</option>
                                                                                    </select>
                                                                                </div>
                                                                                <div className="col-lg-12 d-flex">
                                                                                    <Link to="#" className="btn btn-primary flex-fill"><i className="ti ti-device-floppy me-2"></i>Save Changes</Link>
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
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-01.jpg" title="Demo 01"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-02.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-02.jpg" title="Demo 02"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-03.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-03.jpg" title="Demo 03"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-04.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-04.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-05.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-05.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-06.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-06.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-07.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-07.jpg" title="Demo 04"></a>
                                                                                        <span className="check-icon avatar avatar-md d-flex justify-content-center align-items-center">
                                                                                            <i className="ti ti-check  d-flex justify-content-center align-items-center"></i>
                                                                                        </span>
                                                                                    </div>
                                                                                </div>
                                                                                <div className="img-wrap">
                                                                                    <img src="/assets/img/gallery/gallery-08.jpg" alt="img" />
                                                                                    <div className="img-overlay-1">
                                                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-08.jpg" title="Demo 04"></a>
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



            <div className="chat chat-messages show" id="middle">
                <div>
                    <div className="chat-header">
                        <div className="user-details">
                            <div className="d-xl-none">
                                <Link className="text-muted chat-close me-2" to="#">
                                    <i className="fas fa-arrow-left"></i>
                                </Link>
                            </div>
                            <div className="avatar avatar-lg online flex-shrink-0">
                                <img src="/assets/img/groups/group-01.jpg" className="rounded-circle" alt="image" />
                            </div>
                            <div className="ms-2 overflow-hidden">
                                <h6>The Dream Team</h6>
                                <p className="last-seen text-truncate">40 Member, <span className="text-success">24 Online</span></p>
                            </div>
                        </div>
                        <div className="chat-options">
                            <ul>
                                <li>
                                    <div className="avatar-list-stacked avatar-group-md d-flex">
                                        <span className="avatar avatar-rounded">
                                            <img src="/assets/img/profiles/avatar-06.jpg" alt="img" />
                                        </span>
                                        <span className="avatar avatar-rounded">
                                            <img src="/assets/img/profiles/avatar-01.jpg" alt="img" />
                                        </span>
                                        <span className="avatar avatar-rounded">
                                            <img src="/assets/img/profiles/avatar-02.jpg" alt="img" />
                                        </span>
                                        <span className="avatar avatar-rounded">
                                            <img src="/assets/img/profiles/avatar-04.jpg" alt="img" />
                                        </span>
                                        <Link className="avatar bg-primary avatar-rounded text-fixed-white" to="#">
                                            35+
                                        </Link>
                                    </div>
                                </li>
                                <li>
                                    <Link href="javascript:void(0)" className="btn chat-search-btn" data-bs-toggle="tooltip" data-bs-placement="bottom" title="Search">
                                        <i className="ti ti-search"></i>
                                    </Link>
                                </li>
                                <li title="Group Info" data-bs-toggle="tooltip" data-bs-placement="bottom">
                                    <Link href="javascript:void(0)" className="btn" data-bs-toggle="offcanvas" data-bs-target="#contact-profile">
                                        <i className="ti ti-info-circle"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link className="btn no-bg" to="#" data-bs-toggle="dropdown">
                                        <i className="ti ti-dots-vertical"></i>
                                    </Link>
                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                        <li><Link to="/index-2" className="dropdown-item"><i className="ti ti-x me-2"></i>Close Group</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#mute-notification"><i className="ti ti-volume-off me-2"></i>Mute Notification</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#disappearing-messages"><i className="ti ti-clock-hour-4 me-2"></i>Disappearing Message</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#clear-chat"><i className="ti ti-clear-all me-2"></i>Clear Message</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#delete-chat"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#report-user"><i className="ti ti-thumb-down me-2"></i>Report</Link></li>
                                        <li><Link to="#" className="dropdown-item" data-bs-toggle="modal" data-bs-target="#block-user"><i className="ti ti-ban me-2"></i>Block</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </div>

                        <div className="chat-search search-wrap contact-search">
                            <form>
                                <div className="input-group">
                                    <input type="text" className="form-control" placeholder="Search Contacts" />
                                    <span className="input-group-text"><i className="ti ti-search"></i></span>
                                </div>
                            </form>
                        </div>

                    </div>
                    <div className="chat-body chat-page-group slimscroll">
                        <div className="messages">
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            Hey Design Dynamos! How's everyone doing today?
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-file-export me-2"></i>Copy</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            Hey Edward! Doing well. Just finished up a client meeting. How's everyone else?
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="emonji-wrap">
                                        <Link to="#"><img src="/assets/img/icons/emonji-02.svg" className="me-2" alt="icon" />24</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-03.svg" className="me-2" alt="icon" />15</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-04.svg" className="me-2" alt="icon" />15</Link>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Aaryian Jose<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:40 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="message-content">
                                        Hi all! I'm great, just wrapping up the wireframe for the new project. Excited to share it with you guys!
                                    </div>
                                    <div className="emonji-wrap">
                                        <Link to="#"><img src="/assets/img/icons/emonji-02.svg" className="me-2" alt="icon" />24</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-03.svg" className="me-2" alt="icon" />15</Link>
                                        <Link to="#"><img src="/assets/img/icons/emonji-04.svg" className="me-2" alt="icon" />15</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Aaryian Jose<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:40 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="message-content">
                                        <span className="text-primary">@Aaryian Jose,</span> can you share the wireframe here? Would love to give feedback before our meeting later.
                                    </div>
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Aaryian Jose<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="file-attach">
                                                <span className="file-icon">
                                                    <i className="ti ti-files"></i>
                                                </span>
                                                <div className="ms-2 overflow-hidden">
                                                    <h6 className="mb-1">Ecommerce.zip</h6>
                                                    <p>14.23 KB</p>
                                                </div>
                                                <Link to="#" className="download-icon">
                                                    <i className="ti ti-download"></i>
                                                </Link>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name justify-content-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="message-content">
                                        Send me background images if any for our new project??
                                        <div className="emoj-group wrap-emoji-group ">
                                            <ul>
                                                <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                    <div className="emoj-group-list">
                                                        <ul>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                            <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                        </ul>
                                                    </div>
                                                </li>
                                                <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="chat-img">
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-01.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-01.jpg" title="Demo 01"><i className="ti ti-eye"></i></a>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-02.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-02.jpg" title="Demo 02"><i className="ti ti-eye"></i></a>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-03.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-03.jpg" title="Demo 03"><i className="ti ti-eye"></i></a>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-04.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-04.jpg" title="Demo 04"><i className="ti ti-eye"></i></a>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                                <div className="img-wrap">
                                                    <img src="/assets/img/gallery/gallery-05.jpg" alt="img" />
                                                    <div className="img-overlay">
                                                        <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-05.jpg" title="Demo     04"><i className="ti ti-eye"></i></a>
                                                        <Link to="#"><i className="ti ti-download"></i></Link>
                                                    </div>
                                                </div>
                                            </div>
                                            <a className="gallery-img view-all d-flex align-items-center justify-content-center mt-3" href="/assets/img/gallery/gallery-05.jpg" data-fancybox="gallery-img">
                                                View All Images<i className="ti ti-arrow-right ms-2"></i>
                                            </a>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-check me-2"></i>Mark as Unread</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chat-line">
                                <span className="chat-date">Yesterday</span>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Sarika Jain<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <Link to="#" className="link-info">@all</Link> if anyone can you share final output video of current project?
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="message-video">
                                                <video width="400" controls="">
                                                    <source src="/assets/img/video/video.mp4" type="video/mp4" />
                                                    Your browser does not support HTML5 video.
                                                </video>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            Thanks for Sharing!!! Can we have a call
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Federico Wells<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="chat-profile-name">
                                                <h6>You</h6>
                                            </div>
                                            <div className="message-reply">
                                                Thanks for Sharing!!! Can we have a call??
                                            </div>
                                            Yes Please
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Federico Wells<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="message-content">
                                            <div className="file-attach">
                                                <div className="d-flex align-items-center">
                                                    <span className="file-icon bg-danger text-white">
                                                        <i className="ti ti-phone-call"></i>
                                                    </span>
                                                    <div className="ms-2 overflow-hidden">
                                                        <h6 className="mb-1 text-truncate">Missed Audio Call</h6>
                                                        <p>10 Min 23 Sec</p>
                                                    </div>
                                                </div>
                                                <Link to="#" className="download-icon">
                                                    <i className="ti ti-download"></i>
                                                </Link>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="chats chats-right">
                                <div className="chat-content">
                                    <div className="chat-profile-name text-end">
                                        <h6>You<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="chat-info">
                                        <div className="chat-actions">
                                            <Link className="#" to="#" data-bs-toggle="dropdown">
                                                <i className="ti ti-dots-vertical"></i>
                                            </Link>
                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                <li><Link className="dropdown-item" to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-message"><i className="ti ti-info-circle me-2"></i>Message Info</Link></li>
                                                <li><Link className="dropdown-item reply-button" to="#"><i className="ti ti-arrow-back-up me-2"></i>Reply</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-arrow-forward-up-double me-2"></i>Forward</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Mark as Favourite</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete Group</Link></li>
                                            </ul>
                                        </div>
                                        <div className="message-content">
                                            <div className="file-attach">
                                                <span className="file-icon bg-success text-white">
                                                    <i className="ti ti-phone-incoming"></i>
                                                </span>
                                                <div className="ms-2 overflow-hidden">
                                                    <h6 className="mb-1">Audio Call Ended</h6>
                                                    <p>07 Min 34 Sec</p>
                                                </div>
                                                <Link to="#" className="download-icon">
                                                    <i className="ti ti-download"></i>
                                                </Link>
                                            </div>
                                            <div className="emoj-group">
                                                <ul>
                                                    <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                        <div className="emoj-group-list">
                                                            <ul>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-03.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-10.svg" alt="Icon" /></Link></li>
                                                                <li><Link to="#"><img src="/assets/img/icons/emonji-09.svg" alt="Icon" /></Link></li>
                                                                <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                            </ul>
                                                        </div>
                                                    </li>
                                                    <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                                </div>
                            </div>
                            <div className="chats">
                                <div className="chat-avatar">
                                    <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="image" />
                                </div>
                                <div className="chat-content">
                                    <div className="chat-profile-name">
                                        <h6>Federico Wells<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                    </div>
                                    <div className="message-content">
                                        <span className="animate-typing">is typing
                                            <span className="dot"></span>
                                            <span className="dot"></span>
                                            <span className="dot"></span>
                                        </span>
                                        <div className="emoj-group">
                                            <ul>
                                                <li className="emoj-action"><Link to="#"><i className="ti ti-mood-smile"></i></Link>
                                                    <div className="emoj-group-list">
                                                        <ul>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-02.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-05.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-06.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-07.svg" alt="Icon" /></Link></li>
                                                            <li><Link to="#"><img src="/assets/img/icons/emonji-08.svg" alt="Icon" /></Link></li>
                                                            <li className="add-emoj"><Link to="#"><i className="ti ti-plus"></i></Link></li>
                                                        </ul>
                                                    </div>
                                                </li>
                                                <li><Link to="#" data-bs-toggle="modal" data-bs-target="#forward-message"><i className="ti ti-arrow-forward-up"></i></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="chat-footer">
                    <form className="footer-form">
                        <div className="chat-footer-wrap">
                            <div className="form-item">
                                <Link to="#" className="action-circle"><i className="ti ti-microphone"></i></Link>
                            </div>
                            <div className="form-wrap">
                                <div className="chats reply-chat">
                                    <div className="chat-avatar">
                                        <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                                    </div>
                                    <div className="chat-content">
                                        <div className="chat-profile-name">
                                            <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                        </div>
                                        <div className="chat-info">
                                            <div className="message-content">
                                                <div className="message-reply reply-content">
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <Link to="#" className="close-replay">
                                        <i className="ti ti-x"></i>
                                    </Link>
                                </div>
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
                            <div className="form-item position-relative d-flex align-items-center justify-content-center ">
                                <Link to="#" className="action-circle file-action position-absolute">
                                    <i className="ti ti-folder"></i>
                                </Link>
                                <input type="file" className="open-file position-relative" name="files" id="files" />
                            </div>
                            <div className="form-item">
                                <Link to="#" data-bs-toggle="dropdown">
                                    <i className="ti ti-dots-vertical"></i>
                                </Link>
                                <div className="dropdown-menu dropdown-menu-end p-3">
                                    <Link to="#" className="dropdown-item"><i className="ti ti-file-text me-2"></i>Document</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-camera-selfie me-2"></i>Camera</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-photo-up me-2"></i>Gallery</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-music me-2"></i>Audio</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-map-pin-share me-2"></i>Location</Link>
                                    <Link to="#" className="dropdown-item"><i className="ti ti-user-check me-2"></i>Contact</Link>
                                </div>
                            </div>
                            <div className="form-btn">
                                <button className="btn btn-primary" type="submit">
                                    <i className="ti ti-send"></i>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>



            <div className="chat-offcanvas offcanvas offcanvas-end" data-bs-scroll="true" data-bs-backdrop="false" tabIndex="-1" id="contact-profile">
                <div className="offcanvas-header">
                    <h4 className="offcanvas-title">Group Info</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"><i className="ti ti-x"></i></button>
                </div>
                <div className="offcanvas-body">
                    <div className="chat-contact-info">
                        <div className="profile-content">
                            <div className="contact-profile-info">
                                <div className="avatar avatar-xxl online mb-2">
                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="img" />
                                </div>
                                <h6>The Dream Team</h6>
                                <p>Group - 40 Participants</p>
                            </div>
                            <div className="row gx-3">
                                <div className="col">
                                    <Link className="action-wrap" to="#" data-bs-toggle="modal" data-bs-target="#group_voice">
                                        <i className="ti ti-phone"></i>
                                        <p>Audio</p>
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link className="action-wrap" to="#" data-bs-toggle="modal" data-bs-target="#group_video">
                                        <i className="ti ti-video"></i>
                                        <p>Video</p>
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link className="action-wrap" to="#">
                                        <i className="ti ti-brand-hipchat"></i>
                                        <p>Chat</p>
                                    </Link>
                                </div>
                                <div className="col">
                                    <Link className="action-wrap" to="#">
                                        <i className="ti ti-search"></i>
                                        <p>Search</p>
                                    </Link>
                                </div>
                            </div>
                            <div className="content-wrapper">
                                <h5 className="sub-title">Profile Info</h5>
                                <div className="card">
                                    <div className="card-body">
                                        <div className="d-flex profile-info-content justify-content-between align-items-center border-bottom pb-3 mb-3">
                                            <div>
                                                <h6 className="fs-14">Group Description</h6>
                                                <p className="fs-16">Innovate. Create. Inspire.</p>
                                            </div>
                                            <Link to="#" className="link-icon"><i className="ti ti-edit-circle"></i></Link>
                                        </div>
                                        <p className="fs-12">Group created by Edward Lietz, on 18 Feb 2022 at 1:32 pm</p>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper">
                                <h5 className="sub-title">Social Profiles</h5>
                                <div className="card">
                                    <div className="card-body">
                                        <div className="social-icon">
                                            <Link to="#"><i className="ti ti-brand-facebook"></i></Link>
                                            <Link to="#"><i className="ti ti-brand-twitter"></i></Link>
                                            <Link to="#"><i className="ti ti-brand-instagram"></i></Link>
                                            <Link to="#"><i className="ti ti-brand-linkedin"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper">
                                <h5 className="sub-title">Media Details</h5>
                                <div className="file-item">
                                    <div className="accordion accordion-flush chat-accordion" id="mediafile">
                                        <div className="accordion-item">
                                            <h2 className="accordion-header">
                                                <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-collapse1" aria-expanded="false" aria-controls="chatuser-collapse1">
                                                    <i className="ti ti-photo-shield me-2"></i>Photos
                                                </Link>
                                            </h2>
                                            <div id="chatuser-collapse1" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                <div className="accordion-body">
                                                    <div className="chat-user-photo">
                                                        <div className="chat-img contact-gallery">
                                                            <div className="img-wrap">
                                                                <img src="/assets/img/gallery/gallery-01.jpg" alt="img" />
                                                                <div className="img-overlay">
                                                                    <a className="gallery-img" data-fancybox="gallery-img" href="/assets/imggallery/gallery-01.html" title="Demo 01"><i className="ti ti-eye"></i></a>
                                                                    <Link to="#"><i className="ti ti-download"></i></Link>
                                                                </div>
                                                            </div>
                                                            <div className="img-wrap">
                                                                <img src="/assets/img/gallery/gallery-02.jpg" alt="img" />
                                                                <div className="img-overlay">
                                                                    <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-02.jpg" title="Demo 02"><i className="ti ti-eye"></i></a>
                                                                    <Link to="#"><i className="ti ti-download"></i></Link>
                                                                </div>
                                                            </div>
                                                            <div className="img-wrap">
                                                                <img src="/assets/img/gallery/gallery-03.jpg" alt="img" />
                                                                <div className="img-overlay">
                                                                    <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-03.jpg" title="Demo 03"><i className="ti ti-eye"></i></a>
                                                                    <Link to="#"><i className="ti ti-download"></i></Link>
                                                                </div>
                                                            </div>
                                                            <div className="img-wrap">
                                                                <img src="/assets/img/gallery/gallery-04.jpg" alt="img" />
                                                                <div className="img-overlay">
                                                                    <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-04.jpg" title="Demo 04"><i className="ti ti-eye"></i></a>
                                                                    <Link to="#"><i className="ti ti-download"></i></Link>
                                                                </div>
                                                            </div>
                                                            <div className="img-wrap">
                                                                <img src="/assets/img/gallery/gallery-05.jpg" alt="img" />
                                                                <div className="img-overlay">
                                                                    <a className="gallery-img" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-05.jpg" title="Demo     04"><i className="ti ti-eye"></i></a>
                                                                    <Link to="#"><i className="ti ti-download"></i></Link>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="text-center">
                                                            <a className="gallery-img view-all link-primary d-inline-flex align-items-center justify-content-center mt-3" data-fancybox="gallery-img" href="/assets/img/gallery/gallery-05.jpg">
                                                                All Images<i className="ti ti-arrow-right ms-2"></i>
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="accordion-item">
                                            <h2 className="accordion-header">
                                                <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#media-video" aria-expanded="false" aria-controls="media-video">
                                                    <i className="ti ti-video me-2"></i>Videos
                                                </Link>
                                            </h2>
                                            <div id="media-video" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                <div className="accordion-body">
                                                    <div className="chat-video">
                                                        <Link href="https://www.youtube.com/embed/Mj9WJJNp5wA" data-fancybox="" className="fancybox video-img">
                                                            <img src="/assets/img/video/video.jpg" alt="img" />
                                                            <span><i className="ti ti-player-play-filled"></i></span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="accordion-item">
                                            <h2 className="accordion-header">
                                                <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#media-links" aria-expanded="false" aria-controls="media-links">
                                                    <i className="ti ti-unlink me-2"></i>Links
                                                </Link>
                                            </h2>
                                            <div id="media-links" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                <div className="accordion-body">
                                                    <div className="link-item">
                                                        <span className="link-icon">
                                                            <img src="/assets/img/icons/github-icon.svg" alt="icon" />
                                                        </span>
                                                        <div className="ms-2">
                                                            <p>https://segmentfault.com/u/ans</p>
                                                        </div>
                                                    </div>
                                                    <div className="link-item">
                                                        <span className="link-icon">
                                                            <img src="/assets/img/icons/info-icon.svg" alt="icon" />
                                                        </span>
                                                        <div className="ms-2">
                                                            <p>https://segmentfault.com/u/ans</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="accordion-item">
                                            <h2 className="accordion-header">
                                                <Link to="#" className="accordion-button collapsed" data-bs-toggle="collapse" data-bs-target="#media-document" aria-expanded="false" aria-controls="media-document">
                                                    <i className="ti ti-unlink me-2"></i>Documents
                                                </Link>
                                            </h2>
                                            <div id="media-document" className="accordion-collapse collapse" data-bs-parent="#mediafile">
                                                <div className="accordion-body">
                                                    <div className="document-item">
                                                        <div className="d-flex align-items-center">
                                                            <span className="document-icon">
                                                                <i className="ti ti-file-zip"></i>
                                                            </span>
                                                            <div className="ms-2">
                                                                <h6>Ecommerce.zip</h6>
                                                                <p>10.25 MB zip file</p>
                                                            </div>
                                                        </div>
                                                        <Link to="#" className="download-icon">
                                                            <i className="ti ti-download"></i>
                                                        </Link>
                                                    </div>
                                                    <div className="document-item">
                                                        <div className="d-flex align-items-center">
                                                            <span className="document-icon">
                                                                <i className="ti ti-video"></i>
                                                            </span>
                                                            <div className="ms-2">
                                                                <h6>video-1.mp4</h6>
                                                                <p>20.50 MB video file</p>
                                                            </div>
                                                        </div>
                                                        <Link to="#" className="download-icon">
                                                            <i className="ti ti-download"></i>
                                                        </Link>
                                                    </div>
                                                    <div className="document-item">
                                                        <div className="d-flex align-items-center">
                                                            <span className="document-icon">
                                                                <i className="ti ti-music"></i>
                                                            </span>
                                                            <div className="ms-2">
                                                                <h6>Ecommerce.zip</h6>
                                                                <p>6.25 MB audio file</p>
                                                            </div>
                                                        </div>
                                                        <Link to="#" className="download-icon">
                                                            <i className="ti ti-download"></i>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper other-info mb-0">
                                <h5 className="sub-title">Others</h5>
                                <div className="card">
                                    <div className="card-body list-group profile-item">
                                        <Link to="#" className="list-group-item" data-bs-toggle="offcanvas" data-bs-target="#contact-favourite">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-graph me-2 text-default"></i>Favorites</h6>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <span className="badge badge-danger count-message me-1">12</span>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#mute-notification">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-volume-off me-2 text-warning"></i>Mute Notifications</h6>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#msg-disapper">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-user-off me-2 text-info"></i>Disappearing Messages</h6>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <div className="accordion accordion-flush">
                                            <div className="accordion-item border-bottom">
                                                <h2 className="accordion-header">
                                                    <Link to="#" className="accordion-button px-0 collapsed" data-bs-toggle="collapse" data-bs-target="#chatuser-encryption" aria-expanded="false" aria-controls="chatuser-collapse1">
                                                        <i className="ti ti-shield me-2 text-purple"></i>Encryption
                                                    </Link>
                                                </h2>
                                                <div id="chatuser-encryption" className="accordion-collapse collapse">
                                                    <div className="accordion-body p-0 pb-3">
                                                        <p className="mb-2">Messages are end-to-end encrypted</p>
                                                        <div className="text-center">
                                                            <Link className="view-all link-primary d-inline-flex align-items-center justify-content-center" to="#">
                                                                Click to learn more<i className="ti ti-arrow-right ms-2"></i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <Link to="#" className="list-group-item" data-bs-toggle="offcanvas" data-bs-target="#group-settings">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-settings me-2 text-primary"></i>Group Settings</h6>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper other-info">
                                <div className="d-flex align-items-center justify-content-between">
                                    <h5 className="sub-title">40 Participants</h5>
                                    <Link to="#" className="link-icon"><i className="ti ti-search"></i></Link>
                                </div>
                                <div className="card">
                                    <div className="card-body">
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center overflow-hidden">
                                                        <span className="avatar avatar-lg online flex-shrink-0">
                                                            <img src="/assets/img/profiles/avatar-02.jpg" alt="img" className="rounded-circle" />
                                                        </span>
                                                        <div className="ms-2 overflow-hidden">
                                                            <h6 className="text-truncate mb-1">Sarika Jain</h6>
                                                            <p>Busy</p>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <span className="badge badge-primary-transparent me-2">Admin</span>
                                                        <div className="dropdown">
                                                            <Link to="#" data-bs-toggle="dropdown">
                                                                <i className="ti ti-dots-vertical"></i>
                                                            </Link>
                                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Unpin Chat</Link></li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center overflow-hidden">
                                                        <span className="avatar avatar-lg online flex-shrink-0">
                                                            <img src="/assets/img/profiles/avatar-17.jpg" alt="img" className="rounded-circle" />
                                                        </span>
                                                        <div className="ms-2 overflow-hidden">
                                                            <h6 className="text-truncate mb-1">Edward Lietz</h6>
                                                            <p>Available</p>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <span className="badge badge-primary-transparent me-2">Admin</span>
                                                        <div className="dropdown">
                                                            <Link to="#" data-bs-toggle="dropdown">
                                                                <i className="ti ti-dots-vertical"></i>
                                                            </Link>
                                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Unpin Chat</Link></li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center overflow-hidden">
                                                        <span className="avatar avatar-lg online flex-shrink-0">
                                                            <img src="/assets/img/profiles/avatar-03.jpg" alt="img" className="rounded-circle" />
                                                        </span>
                                                        <div className="ms-2 overflow-hidden">
                                                            <h6 className="text-truncate mb-1">Clyde Smith</h6>
                                                            <p>Available</p>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <div className="dropdown">
                                                            <Link to="#" data-bs-toggle="dropdown">
                                                                <i className="ti ti-dots-vertical"></i>
                                                            </Link>
                                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Unpin Chat</Link></li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="card mb-3">
                                            <div className="card-body">
                                                <div className="d-flex align-items-center justify-content-between">
                                                    <div className="d-flex align-items-center overflow-hidden">
                                                        <span className="avatar avatar-lg online flex-shrink-0">
                                                            <img src="/assets/img/profiles/avatar-05.jpg" alt="img" className="rounded-circle" />
                                                        </span>
                                                        <div className="ms-2 overflow-hidden">
                                                            <h6 className="text-truncate mb-1">Federico Wells</h6>
                                                            <p>Available</p>
                                                        </div>
                                                    </div>
                                                    <div className="d-flex align-items-center">
                                                        <div className="dropdown">
                                                            <Link to="#" data-bs-toggle="dropdown">
                                                                <i className="ti ti-dots-vertical"></i>
                                                            </Link>
                                                            <ul className="dropdown-menu dropdown-menu-end p-3">
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-logout-2 me-2"></i>Exit Group</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                                                <li><Link className="dropdown-item" to="#"><i className="ti ti-pinned me-2"></i>Unpin Chat</Link></li>
                                                            </ul>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-center">
                                            <Link className="view-all link-primary d-inline-flex align-items-center justify-content-center" to="#">
                                                View All(35 more)<i className="ti ti-arrow-right ms-2"></i>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="content-wrapper other-info mb-0">
                                <div className="card mb-0">
                                    <div className="card-body list-group profile-item">
                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#group-logout">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-logout-2 me-2 text-danger"></i>Exit Group</h6>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#report-group">
                                            <div className="profile-info">
                                                <h6><i className="ti ti-thumb-down me-2 text-danger"></i>Report User</h6>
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



            <div className="chat-offcanvas fav-canvas offcanvas offcanvas-end" data-bs-scroll="true" data-bs-backdrop="false" tabIndex="-1" id="contact-favourite">
                <div className="offcanvas-header">
                    <h4 className="offcanvas-title"><Link to="#" data-bs-toggle="offcanvas" data-bs-target="#contact-profile" data-bs-dismiss="offcanvas"><i className="ti ti-arrow-left me-2"></i></Link>Favourites</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"><i className="ti ti-x"></i></button>
                </div>
                <div className="offcanvas-body">
                    <div className="favourite-chats">
                        <div className="text-end mb-4">
                            <Link to="#" className="btn btn-light"><i className="ti ti-heart-minus me-2"></i>Mark all Unfavourite</Link>
                        </div>
                        <div className="chats">
                            <div className="chat-avatar">
                                <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="image" />
                            </div>
                            <div className="chat-content">
                                <div className="chat-profile-name">
                                    <h6>Edward Lietz<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:39 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                </div>
                                <div className="chat-info">
                                    <div className="message-content">
                                        Thanks!!!, I ll Update you Once i check the Examples
                                    </div>
                                    <div className="chat-actions">
                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                            <i className="ti ti-dots-vertical"></i>
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Unfavourite</Link></li>
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <p>Saved on 23 Septemer 2024</p>
                            </div>
                        </div>
                        <div className="chats">
                            <div className="chat-avatar">
                                <img src="/assets/img/profiles/avatar-04.jpg" className="rounded-circle" alt="image" />
                            </div>
                            <div className="chat-content">
                                <div className="chat-profile-name">
                                    <h6>Carla Jenkins<i className="ti ti-circle-filled fs-7 mx-2"></i><span className="chat-time">02:45 PM</span><span className="msg-read success"><i className="ti ti-checks"></i></span></h6>
                                </div>
                                <div className="chat-info">
                                    <div className="message-content bg-transparent p-0">
                                        <div className="message-audio">
                                            <audio controls="">
                                                <source src="/assets/img/audio/audio.mp3" type="audio/mpeg" />
                                                Your browser does not support the audio element.
                                            </audio>
                                        </div>
                                    </div>
                                    <div className="chat-actions">
                                        <Link className="#" to="#" data-bs-toggle="dropdown">
                                            <i className="ti ti-dots-vertical"></i>
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-heart me-2"></i>Unfavourite</Link></li>
                                            <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                        </ul>
                                    </div>
                                </div>
                                <p>Saved on 26 Septemer 2024</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="chat-offcanvas fav-canvas offcanvas offcanvas-end" data-bs-scroll="true" data-bs-backdrop="false" tabIndex="-1" id="contact-message">
                <div className="offcanvas-header">
                    <h4 className="offcanvas-title"><Link to="#" data-bs-toggle="offcanvas" data-bs-dismiss="offcanvas"><i className="ti ti-arrow-left me-2"></i></Link>Message Info</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"><i className="ti ti-x"></i></button>
                </div>
                <div className="offcanvas-body">
                    <div className="info-chats">
                        <div className="text-end mb-4">
                            <Link to="#" className="btn btn-light"><i className="ti ti-heart-minus me-2"></i>Mark all Unfavourite</Link>
                        </div>
                        <div className="chats chats-right">
                            <div className="chat-content">
                                <div className="chat-info">
                                    <div className="message-content">
                                        Hey Edward! Doing well. Just finished up a client meeting. How's everyone else?
                                    </div>
                                </div>
                            </div>
                            <div className="chat-avatar">
                                <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle dreams_chat" alt="image" />
                            </div>
                        </div>
                        <h6 className="mb-4"><i className="ti ti-checks text-success me-2"></i>Read By</h6>
                        <div className="d-flex align-items-center mb-4">
                            <span className="avatar avatar-lg online">
                                <img src="/assets/img/profiles/avatar-06.jpg" alt="img" className="rounded-circle" />
                            </span>
                            <div className="ms-2 overflow-hidden">
                                <h6 className="text-truncate fw-normal mb-1">Edward Lietz</h6>
                                <p>02:40 PM </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center mb-4">
                            <span className="avatar avatar-lg online">
                                <img src="/assets/img/profiles/avatar-01.jpg" alt="img" className="rounded-circle" />
                            </span>
                            <div className="ms-2 overflow-hidden">
                                <h6 className="text-truncate fw-normal mb-1">Aaryian Jose</h6>
                                <p>02:40 PM </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center mb-4">
                            <span className="avatar avatar-lg online">
                                <img src="/assets/img/profiles/avatar-02.jpg" alt="img" className="rounded-circle" />
                            </span>
                            <div className="ms-2 overflow-hidden">
                                <h6 className="text-truncate fw-normal mb-1">Sarika Jain</h6>
                                <p>02:40 PM </p>
                            </div>
                        </div>
                        <div className="d-flex align-items-center mb-0">
                            <span className="avatar avatar-lg online">
                                <img src="/assets/img/profiles/avatar-03.jpg" alt="img" className="rounded-circle" />
                            </span>
                            <div className="ms-2 overflow-hidden">
                                <h6 className="text-truncate fw-normal mb-1">Clyde Smith</h6>
                                <p>02:40 PM </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="invite">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Invite Others</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="#">
                                <div className="row">
                                    <div className="col-lg-12">
                                        <label className="form-label">Email Address or Phone Number</label>
                                        <div className="input-icon mb-3 position-relative">
                                            <input type="text" value="" className="form-control" />
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <label className="form-label">Invitation Message</label>
                                        <textarea className="form-control mb-3"></textarea>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button className="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#new-chat">Send Invitation</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="mute-notification">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">
                                Mute Notifications
                            </h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/chat.html">
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="mute" id="mute1" />
                                    <label className="form-check-label" htmlFor="mute1">30 Minutes</label>
                                </div>
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="mute" id="mute2" />
                                    <label className="form-check-label" htmlFor="mute2">1 Hour</label>
                                </div>
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="mute" id="mute3" />
                                    <label className="form-check-label" htmlFor="mute3">1 Day</label>
                                </div>
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="mute" id="mute4" />
                                    <label className="form-check-label" htmlFor="mute4">1 Week</label>
                                </div>
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="mute" id="mute5" />
                                    <label className="form-check-label" htmlFor="mute5">1 Month</label>
                                </div>
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="mute" id="mute6" />
                                    <label className="form-check-label" htmlFor="mute6">1 Year</label>
                                </div>
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="mute" id="mute7" />
                                    <label className="form-check-label" htmlFor="mute7">Always</label>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Mute</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="msg-disapper">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Disappearing Messages</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
                                <div className="block-wrap mb-3">
                                    <p className="text-gray-9">
                                        For more privacy and storage, all new messages will disappear from this chat for everyone after the selected duration, except when kept. Anyone in the chat can change this setting.
                                    </p>
                                </div>
                                <div className="mb-3">
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="disappear1" />
                                        <label className="form-check-label" htmlFor="disappear1">24 Hours</label>
                                    </div>
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="disappear2" />
                                        <label className="form-check-label" htmlFor="disappear2">7 Days</label>
                                    </div>
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="disappear3" />
                                        <label className="form-check-label" htmlFor="disappear3">90 Days</label>
                                    </div>
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="disappear4" />
                                        <label className="form-check-label" htmlFor="disappear4">Off</label>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Save</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="chat-offcanvas offcanvas offcanvas-end" data-bs-scroll="true" data-bs-backdrop="false" tabIndex="-1" id="group-settings">
                <div className="offcanvas-header">
                    <h4 className="offcanvas-title">Group Settings</h4>
                    <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"><i className="ti ti-x"></i></button>
                </div>
                <div className="offcanvas-body">
                    <div className="chat-contact-info">
                        <div className="profile-content">
                            <div className="content-wrapper other-info">
                                <div className="card">
                                    <div className="card-body list-group profile-item">
                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#edit-group">
                                            <div className="profile-info">
                                                <h6 className="fs-16">Edit Group Settings</h6>
                                                <p>All Participants</p>
                                            </div>
                                            <div className="d-flex align-items-center">
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>

                                        <div className="accordion accordion-flush chat-accordion list-group-item" id="send-settings">
                                            <div className="accordion-item w-100">
                                                <h2 className="accordion-header">
                                                    <Link to="#" className="accordion-button py-0 collapsed" data-bs-toggle="collapse" data-bs-target="#send-privacy" aria-expanded="false" aria-controls="send-privacy">
                                                        Send Messages
                                                    </Link>
                                                </h2>
                                                <p className="fs-16 p-0 mb-0">All Participants</p>
                                                <div id="send-privacy" className="accordion-collapse collapse" data-bs-parent="#send-settings">
                                                    <div className="accordion-body p-0 pt-3">
                                                        <div className="form-check mb-3">
                                                            <input className="form-check-input" type="radio" name="mute" id="participant" checked="" />
                                                            <label className="form-check-label" htmlFor="participant">All Participants</label>
                                                        </div>
                                                        <div className="form-check mb-3">
                                                            <input className="form-check-input" type="radio" name="mute" id="admin" />
                                                            <label className="form-check-label" htmlFor="admin">Only Admins</label>
                                                        </div>
                                                        <Link to="#" className="btn btn-primary w-100">Save Changes</Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#approve-participants">
                                            <div className="profile-info">
                                                <h6 className="fs-16">Approve New Participants</h6>
                                                <p>Off</p>
                                            </div>
                                            <div>
                                                <span className="link-icon"><i className="ti ti-chevron-right"></i></span>
                                            </div>
                                        </Link>
                                        <Link to="#" className="list-group-item" data-bs-toggle="modal" data-bs-target="#edit-admin">
                                            <div className="profile-info">
                                                <h6 className="fs-16">Edit Group Admins</h6>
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



            <div className="modal fade" id="approve-participants">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Edit Group Settings</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
                                <div className="block-wrap mb-3">
                                    <p className="text-gray-9">
                                        When turned on, admins must approve anyone who wants to join this group.
                                    </p>
                                </div>
                                <div className="mb-3">
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="approve1" checked="" />
                                        <label className="form-check-label" htmlFor="approve1">Off</label>
                                    </div>
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="approve2" />
                                        <label className="form-check-label" htmlFor="approve2">On</label>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Save</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="block-user">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Block User</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/chat.html">
                                <div className="block-wrap text-center mb-3">
                                    <span className="user-icon mb-3 mx-auto bg-transparent-info">
                                        <i className="ti ti-user-off text-info"></i>
                                    </span>
                                    <p className="text-grya-9">Blocked contacts will no longer be able to call you or send you messages.</p>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Block</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="report-user">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Report User</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/chat.html">
                                <div className="block-wrap mb-3">
                                    <p className="text-grya-9 mb-3">If you block this contact and clear the chat, messages will only be removed from this device and your devices on the newer versions of DreamsChat</p>
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" name="mute" id="report" />
                                        <label className="form-check-label" htmlFor="report">Report User</label>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Report</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="delete-chat">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Delete Chat</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/chat.html">
                                <div className="block-wrap text-center mb-3">
                                    <span className="user-icon mb-3 mx-auto bg-transparent-danger">
                                        <i className="ti ti-trash text-danger"></i>
                                    </span>
                                    <p className="text-grya-9">Clearing or deleting entire chats will only remove messages from this device and your devices on the newer versions of DreamsChat.</p>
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



            <div className="modal fade" id="voice_call">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header justify-content-center border-0">
                            <span className="model-icon bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                <i className="ti ti-phone-call"></i>
                            </span>
                            <h4 className="modal-title">Audio Calling...</h4>
                        </div>
                        <div className="modal-body pb-0">
                            <div className="card bg-light mb-0">
                                <div className="card-body d-flex justify-content-center">
                                    <div>
                                        <span className="avatar avatar-xxl">
                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                        </span>
                                        <h6 className="fs-14">Edward Lietz</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer justify-content-center border-0">
                            <Link to="#" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2" data-bs-toggle="modal" data-bs-target="#voice_attend"><span>
                                <i className="ti ti-phone fs-20"></i>
                            </span></Link>
                            <Link to="#" data-bs-dismiss="modal" aria-label="Close" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center"><span>
                                <i className="ti ti-phone-off fs-20"></i>
                            </span></Link>
                        </div>
                    </div>
                </div>
            </div>




            <div className="modal voice-call fade" id="voice_attend">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header d-flex border-0 pb-0">
                            <div className="card bg-transparent-dark flex-fill border mb-3">
                                <div className="card-body d-flex justify-content-between p-3">
                                    <div className="d-flex align-items-center">
                                        <span className="avatar avatar-lg online me-2">
                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                        </span>
                                        <div>
                                            <h6>Edward Lietz</h6>
                                            <span>+22-555-345-11</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <span className="badge border border-primary  text-primary badge-sm me-2">
                                            <i className="ti ti-point-filled"></i>
                                            01:15:25
                                        </span>
                                        <Link to="#" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white" data-bs-toggle="modal" data-bs-target="#voice_group">
                                            <i className="ti ti-user-plus"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-body border-0 pt-0">
                            <div className="card audio-crd bg-transparent-dark border">
                                <div className="modal-bgimg">
                                    <span className="modal-bg1">
                                        <img src="/assets/img/bg/bg-02.png" className="img-fluid" alt="bg" />
                                    </span>
                                    <span className="modal-bg2">
                                        <img src="/assets/img/bg/bg-03.png" className="img-fluid" alt="bg" />
                                    </span>
                                </div>
                                <div className="card-body p-3">
                                    <div className="d-flex justify-content-center align-items-center pt-5">
                                        <span className="avatar avatar-xxxl bg-soft-primary rounded-circle p-2">
                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                        </span>

                                    </div>
                                    <div className="d-flex align-items-end justify-content-end">
                                        <span className="call-span border border-2 border-primary d-flex justify-content-center align-items-center rounded">
                                            <span className="avatar avatar-xl bg-soft-primary rounded-circle p-2">
                                                <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle" alt="user" />
                                            </span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer justify-content-center border-0 pt-0">
                            <div className="call-controll-block d-flex align-items-center justify-content-center rounded-pill">
                                <Link to="#" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                    <i className="ti ti-microphone"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-volume"></i>
                                </Link>
                                <Link to="#" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                    <i className="ti ti-phone"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-maximize"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-dots"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal voice-call fade" id="voice_group">
                <div className="modal-dialog modal-dialog-centered modal-lg">
                    <div className="modal-content">
                        <div className="modal-header d-flex border-0 pb-0">
                            <div className="card bg-transparent-dark flex-fill border mb-3">
                                <div className="card-body d-flex justify-content-between p-3">
                                    <div className="row justify-content-between flex-fill row-gap-3">
                                        <div className="col-lg-5">
                                            <div className="d-flex justify-content-between align-items-center flex-wrap row-gap-2">
                                                <h3>Weekly Report Call</h3>

                                            </div>
                                        </div>
                                        <div className="col-lg-4">
                                            <div className="d-flex justify-content-start align-items-center">
                                                <span className="badge border border-primary  text-primary badge-sm me-3">
                                                    <i className="ti ti-point-filled"></i>
                                                    01:15:25
                                                </span>
                                                <Link to="#" data-bs-toggle="modal" className="badge badge-danger badge-sm">Leave</Link>
                                            </div>
                                        </div>
                                        <div className="col-lg-3">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex">
                                                    <span className="user-add bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                                        6
                                                    </span>
                                                    <Link to="#" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white">
                                                        <i className="ti ti-user-plus"></i>
                                                    </Link>
                                                </div>
                                                <div className="row justify-content-center">
                                                    <div className="layout-tab d-flex justify-content-center ">
                                                        <div className="nav nav-pills inner-tab " id="pills-tab2" role="tablist">
                                                            <div className="nav-item me-0" role="presentation">
                                                                <Link to="#" className="nav-link bg-white text-gray p-0 fs-16 me-2" id="pills-single-tab" data-bs-toggle="pill" data-bs-target="#pills-single" role="tab" aria-controls="pills-single" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-square"></i>
                                                                </Link>
                                                            </div>
                                                            <div className="nav-item" role="presentation">
                                                                <Link to="#" className="nav-link active bg-white text-gray p-0 fs-16" id="pills-group-tab" data-bs-toggle="pill" data-bs-target="#pills-group" role="tab" aria-controls="pills-group" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-layout-grid"></i>
                                                                </Link>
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
                        <div className="modal-body border-0 pt-0">
                            <div className="tab-content dashboard-tab">
                                <div className="tab-pane fade" id="pills-single" role="tabpanel" aria-labelledby="pills-single-tab">
                                    <div className="card audio-crd bg-transparent-dark border">
                                        <div className="modal-bgimg">
                                            <span className="modal-bg1">
                                                <img src="/assets/img/bg/bg-02.png" className="img-fluid" alt="bg" />
                                            </span>
                                            <span className="modal-bg2">
                                                <img src="/assets/img/bg/bg-03.png" className="img-fluid" alt="bg" />
                                            </span>
                                        </div>
                                        <div className="card-body p-3">
                                            <div className="single-img d-flex justify-content-center align-items-center">
                                                <span className=" avatar avatar-xxxl bg-soft-primary rounded-circle p-2">
                                                    <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                                </span>
                                            </div>
                                            <div className="d-flex align-items-end justify-content-end">
                                                <span className="call-span border border-2 border-primary d-flex justify-content-center align-items-center rounded">
                                                    <span className="avatar avatar-xxl bg-soft-primary rounded-circle p-2">
                                                        <img src="/assets/img/profiles/avatar-17.jpg" className="rounded-circle" alt="user" />
                                                    </span>
                                                </span>
                                            </div>
                                        </div>

                                    </div>

                                </div>
                                <div className="tab-pane fade active show" id="pills-group" role="tabpanel" aria-labelledby="pills-group-tab">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="card audio-crd bg-transparent-dark border border-primary pt-4">
                                                <div className="modal-bgimg">
                                                    <span className="modal-bg1">
                                                        <img src="/assets/img/bg/bg-02.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                    <span className="modal-bg2">
                                                        <img src="/assets/img/bg/bg-03.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                </div>
                                                <div className="card-body ">
                                                    <div className="d-flex justify-content-center align-items-center">
                                                        <span className="avatar avatar-xxxl bg-soft-primary rounded-circle p-2">
                                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                                        </span>
                                                    </div>
                                                    <div className="d-flex align-items-end justify-content-end">
                                                        <span className="badge badge-info">Edwin</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="card audio-crd bg-transparent-dark border pt-4">
                                                <div className="modal-bgimg">
                                                    <span className="modal-bg1">
                                                        <img src="/assets/img/bg/bg-02.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                    <span className="modal-bg2">
                                                        <img src="/assets/img/bg/bg-03.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                </div>
                                                <div className="card-body ">
                                                    <div className="d-flex justify-content-center align-items-center">
                                                        <span className="avatar avatar-xxxl bg-soft-primary rounded-circle p-2">
                                                            <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="user" />
                                                        </span>
                                                    </div>
                                                    <div className="d-flex align-items-end justify-content-end">
                                                        <span className="badge badge-info">Edwin</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="card audio-crd bg-transparent-dark border pt-4">
                                                <div className="modal-bgimg">
                                                    <span className="modal-bg1">
                                                        <img src="/assets/img/bg/bg-02.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                    <span className="modal-bg2">
                                                        <img src="/assets/img/bg/bg-03.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                </div>
                                                <div className="card-body ">
                                                    <div className="d-flex justify-content-center align-items-center">
                                                        <span className="avatar avatar-xxxl bg-soft-primary rounded-circle p-2">
                                                            <img src="/assets/img/profiles/avatar-02.jpg" className="rounded-circle" alt="user" />
                                                        </span>
                                                    </div>
                                                    <div className="d-flex align-items-end justify-content-end">
                                                        <span className="badge badge-info">Edwin</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="card audio-crd bg-transparent-dark border pt-4">
                                                <div className="modal-bgimg">
                                                    <span className="modal-bg1">
                                                        <img src="/assets/img/bg/bg-02.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                    <span className="modal-bg2">
                                                        <img src="/assets/img/bg/bg-03.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                </div>
                                                <div className="card-body ">
                                                    <div className="d-flex justify-content-center align-items-center">
                                                        <span className="avatar avatar-xxxl bg-soft-primary rounded-circle p-2">
                                                            <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="user" />
                                                        </span>
                                                    </div>
                                                    <div className="d-flex align-items-end justify-content-end">
                                                        <span className="badge badge-info">Edwin</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="card audio-crd bg-transparent-dark border pt-4">
                                                <div className="modal-bgimg">
                                                    <span className="modal-bg1">
                                                        <img src="/assets/img/bg/bg-02.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                    <span className="modal-bg2">
                                                        <img src="/assets/img/bg/bg-03.png" className="img-fluid" alt="bg" />
                                                    </span>
                                                </div>
                                                <div className="card-body">
                                                    <div className="d-flex justify-content-center align-items-center">
                                                        <span className="avatar avatar-xxxl bg-soft-primary rounded-circle p-2">
                                                            <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="user" />
                                                        </span>
                                                    </div>
                                                    <div className="d-flex align-items-end justify-content-end">
                                                        <span className="badge badge-info">Edwin</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer justify-content-center border-0 pt-0">
                            <div className="call-controll-block d-flex align-items-center justify-content-center rounded-pill">
                                <Link to="#" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                    <i className="ti ti-microphone"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-volume"></i>
                                </Link>
                                <Link to="#" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                    <i className="ti ti-phone"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-maximize"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-dots"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="video-call">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header justify-content-center border-0">
                            <span className="model-icon bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                <i className="ti ti-video"></i>
                            </span>
                            <h4 className="modal-title">Video Calling...</h4>
                        </div>
                        <div className="modal-body pb-0">
                            <div className="card bg-light mb-0">
                                <div className="card-body d-flex justify-content-center">
                                    <div>
                                        <span className="avatar avatar-xxl">
                                            <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                        </span>
                                        <h6 className="fs-14">Edward Lietz</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer justify-content-center border-0">
                            <Link to="#" data-bs-toggle="modal" data-bs-target="#start-video-call" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2"><span>
                                <i className="ti ti-phone fs-20"></i>
                            </span></Link>
                            <Link to="#" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center" data-bs-dismiss="modal" aria-label="close"><span>
                                <i className="ti ti-phone-off fs-20"></i>
                            </span></Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal fade" id="start-video-call">
                <div className="modal-dialog modal-xl modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header d-flex border-0 pb-0">
                            <div className="card bg-transparent-dark flex-fill border">
                                <div className="card-body d-flex justify-content-between">
                                    <div className="d-flex align-items-center">
                                        <span className="avatar avatar-lg online me-2">
                                            <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="user" />
                                        </span>
                                        <div>
                                            <h6>Federico Wells</h6>
                                            <span>+22-555-345-11</span>
                                        </div>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <span className="badge border border-primary  text-primary badge-sm me-2">
                                            <i className="ti ti-point-filled"></i>
                                            01:15:25
                                        </span>
                                        <Link to="#" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white" data-bs-toggle="modal" data-bs-target="#video_group">
                                            <i className="ti ti-user-plus"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-body border-0 pt-0">
                            <div className="video-call-view br-8 overflow-hidden position-relative">
                                <img src="/assets/img/video/video-member-01.jpg" alt="user-image" />
                                <div className="mini-video-view active br-8 overflow-hidden position-absolute">
                                    <img src="/assets/img/video/user-image.jpg" alt="" />
                                    <div className="bg-soft-primary mx-auto default-profile rounded-circle align-items-center justify-content-center">
                                        <span className="avatar  avatar-lg rounded-circle bg-primary ">RG</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer justify-content-center border-0 pt-0">
                            <div className="call-controll-block d-flex align-items-center justify-content-center rounded-pill">
                                <Link to="#" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                    <i className="ti ti-microphone"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-volume"></i>
                                </Link>
                                <Link to="#" className="call-controll mute-video d-flex align-items-center justify-content-center">
                                    <i className="ti ti-video"></i>
                                </Link>
                                <Link to="#" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                    <i className="ti ti-phone"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-mood-smile"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-maximize"></i>
                                </Link>
                                <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-dots"></i>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>


            <div className="modal fade" id="group_video">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header justify-content-center border-0">
                            <span className="model-icon bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                <i className="ti ti-video"></i>
                            </span>
                            <h4 className="modal-title">Video Calling...</h4>
                        </div>
                        <div className="modal-body pb-0">
                            <div className="card bg-light mb-0">
                                <div className="card-body d-flex justify-content-center">
                                    <div>
                                        <div className="d-flex justify-content-center avatar-group mb-2">
                                            <Link to="#" className=" ">
                                                <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                            <Link to="#" className="">
                                                <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                            <Link to="#" className="">
                                                <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                            <Link to="#" className="">
                                                <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                        </div>
                                        <h6 className="fs-14">Edward Lietz, Aariyan Jose, Federico Wells, +1</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer justify-content-center border-0">
                            <Link to="#" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2" data-bs-toggle="modal" data-bs-target="#video_group"><span>
                                <i className="ti ti-phone fs-20"></i>
                            </span></Link>
                            <Link to="#" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center"><span>
                                <i className="ti ti-phone-off fs-20"></i>
                            </span></Link>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="video_group" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered modal-xl">
                    <div className="modal-content">
                        <div className="modal-header d-flex border-0 pb-0">
                            <div className="card bg-transparent-dark flex-fill border mb-3">
                                <div className="card-body d-flex justify-content-between p-3">
                                    <div className="row justify-content-between flex-fill row-gap-3">
                                        <div className="col-lg-5 col-sm-12">
                                            <div className="d-flex justify-content-between align-items-center row-gap-2">
                                                <h3>Weekly Report Call</h3>

                                            </div>
                                        </div>
                                        <div className="col-lg-5 col-sm-12">
                                            <div className="d-flex justify-content-start align-items-center">
                                                <span className="badge border border-primary  text-primary badge-sm me-3">
                                                    <i className="ti ti-point-filled"></i>
                                                    01:15:25
                                                </span>
                                                <Link to="#" data-bs-toggle="modal" className="badge badge-danger badge-sm">Leave</Link>
                                            </div>
                                        </div>
                                        <div className="col-lg-2 col-sm-12">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex">
                                                    <span className="user-add bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                                        6
                                                    </span>
                                                    <Link to="#" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white">
                                                        <i className="ti ti-user-plus"></i>
                                                    </Link>
                                                </div>
                                                <div className="row justify-content-center">
                                                    <div className="layout-tab d-flex justify-content-center ">
                                                        <div className="nav nav-pills inner-tab " id="pills-tab3" role="tablist">
                                                            <div className="nav-item me-0" role="presentation">
                                                                <Link to="#" className="nav-link bg-white text-gray p-0 fs-16 me-2" id="pills-single2-tab" data-bs-toggle="pill" data-bs-target="#pills-single2" role="tab" aria-controls="pills-single2" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-square"></i>
                                                                </Link>
                                                            </div>
                                                            <div className="nav-item" role="presentation">
                                                                <Link to="#" className="nav-link active bg-white text-gray p-0 fs-16" id="pills-group2-tab" data-bs-toggle="pill" data-bs-target="#pills-group2" role="tab" aria-controls="pills-group2" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-layout-grid"></i>
                                                                </Link>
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
                        <div className="modal-body border-0 pt-0">
                            <div className="tab-content dashboard-tab">
                                <div className="tab-pane fade" id="pills-single2" role="tabpanel" aria-labelledby="pills-single2-tab">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="video-call-view br-8 overflow-hidden position-relative">
                                                <img src="/assets/img/video/video-member-01.jpg" alt="user-image" />
                                                <div className="mini-video-view active br-8 overflow-hidden position-absolute">
                                                    <img src="/assets/img/video/user-image.jpg" alt="" />
                                                    <div className="bg-soft-primary mx-auto default-profile rounded-circle align-items-center justify-content-center">
                                                        <span className="avatar  avatar-lg rounded-circle bg-primary ">RG</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                                <div className="tab-pane fade active show" id="pills-group2" role="tabpanel" aria-labelledby="pills-group2-tab">
                                    <div className="row row-gap-4">
                                        <div className="col-md-6 d-flex">
                                            <div className="video-call-view br-8 overflow-hidden flex-fill">
                                                <img src="/assets/img/video/video-member-02.jpg" alt="user-image" />
                                            </div>
                                        </div>
                                        <div className="col-md-6 d-flex">
                                            <div className="video-call-view br-8 overflow-hidden flex-fill">
                                                <img src="/assets/img/video/video-member-03.jpg" alt="user-image" />
                                            </div>
                                        </div>
                                        <div className="col-md-4 d-flex">
                                            <div className="video-call-view br-8 overflow-hidden flex-fill">
                                                <img src="/assets/img/video/video-member-05.jpg" alt="user-image" />
                                            </div>
                                        </div>
                                        <div className="col-md-4 d-flex">
                                            <div className="video-call-view br-8 overflow-hidden flex-fill">
                                                <img src="/assets/img/video/video-member-04.jpg" alt="user-image" />
                                            </div>
                                        </div>
                                        <div className="col-md-4 d-flex">
                                            <div className="video-call-view br-8 overflow-hidden default-mode d-flex align-items-center  flex-fill">
                                                <div className="bg-soft-primary mx-auto default-profile rounded-circle d-flex align-items-center justify-content-center">
                                                    <span className="avatar  avatar-lg rounded-circle bg-primary ">RG</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </div>
                            <div className="modal-footer justify-content-center border-0">
                                <div className="call-controll-block d-flex align-items-center justify-content-center rounded-pill">
                                    <Link to="#" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                        <i className="ti ti-microphone"></i>
                                    </Link>
                                    <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-volume"></i>
                                    </Link>
                                    <Link to="#" className="call-controll mute-video d-flex align-items-center justify-content-center">
                                        <i className="ti ti-video"></i>
                                    </Link>
                                    <Link to="#" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                        <i className="ti ti-phone"></i>
                                    </Link>
                                    <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-mood-smile"></i>
                                    </Link>
                                    <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-maximize"></i>
                                    </Link>
                                    <Link to="#" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-dots"></i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="new-call">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">New Call</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/all-calls.html">
                                <div className="search-wrap contact-search mb-3">
                                    <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Search" />
                                        <Link to="#" className="input-group-text"><i className="ti ti-search"></i></Link>
                                    </div>
                                </div>
                                <h6 className="mb-3 fw-medium fs-16">Contacts</h6>
                                <div className="contact-scroll contact-select mb-3">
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
                                        <div className="d-inline-flex">
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></Link>
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></Link>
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
                                        <div className="d-inline-flex">
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></Link>
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></Link>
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
                                        <div className="d-inline-flex">
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></Link>
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></Link>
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
                                        <div className="d-inline-flex">
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></Link>
                                            <Link to="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></Link>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="edit-group">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Edit Group Settings</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
                                <div className="block-wrap mb-3">
                                    <p className="text-gray-9">
                                        Choose who can change this group's subject, icon, and description. They can also edit the disappearing message timer and keep or unkeep messages.
                                    </p>
                                </div>
                                <div className="mb-3">
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="edit1" checked="" />
                                        <label className="form-check-label" htmlFor="edit1">All Participants</label>
                                    </div>
                                    <div className="form-check mb-3">
                                        <input className="form-check-input" type="radio" name="mute" id="edit2" />
                                        <label className="form-check-label" htmlFor="edit2">Only Admins</label>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Save</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="edit-admin">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Edit Group Admins</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
                                <div className="search-wrap contact-search mb-3">
                                    <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Search" />
                                        <Link to="#" className="input-group-text"><i className="ti ti-search"></i></Link>
                                    </div>
                                </div>
                                <h6 className="mb-3 fw-medium fs-16">Contacts</h6>
                                <div className="contact-scroll contact-select mb-3">
                                    <div className="contact-user d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="ms-2">
                                                <h6>Aaryian Jose</h6>
                                                <p>App Developer</p>
                                            </div>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Save</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="new-chat">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">New Chat</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
                                <div className="search-wrap contact-search mb-3">
                                    <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Search" />
                                        <Link to="#" className="input-group-text"><i className="ti ti-search"></i></Link>
                                    </div>
                                </div>
                                <h6 className="mb-3 fw-medium fs-16">Contacts</h6>
                                <div className="contact-scroll contact-select mb-3">
                                    <div className="contact-user d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="ms-2">
                                                <h6>Aaryian Jose</h6>
                                                <p>App Developer</p>
                                            </div>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Start Chat</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="add-contact">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Add Contact</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="#">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label">First Name</label>
                                            <div className="input-icon position-relative">
                                                <input type="text" className="form-control" />
                                                <span className="input-icon-addon">
                                                    <i className="ti ti-user"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label">Last Name</label>
                                            <div className="input-icon position-relative">
                                                <input type="text" className="form-control" />
                                                <span className="input-icon-addon">
                                                    <i className="ti ti-user"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="mb-3">
                                            <label className="form-label">Email</label>
                                            <div className="input-icon position-relative">
                                                <input type="text" className="form-control" />
                                                <span className="input-icon-addon">
                                                    <i className="ti ti-mail"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label">Phone</label>
                                            <div className="input-icon position-relative">
                                                <input type="text" className="form-control" />
                                                <span className="input-icon-addon">
                                                    <i className="ti ti-phone"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label">Date of Birth</label>
                                            <div className="input-icon position-relative">
                                                <input type="text" className="form-control" />
                                                <span className="input-icon-addon">
                                                    <i className="ti ti-calendar-event"></i>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="mb-3">
                                            <label className="form-label">Website Address</label>
                                            <div className="input-icon position-relative">
                                                <input type="text" className="form-control" />
                                                <span className="input-icon-addon">
                                                    <i className="ti ti-globe"></i>
                                                </span>
                                            </div>
                                        </div>
                                        <div className="card border">
                                            <div className="card-header border-bottom">
                                                <h6>Social Information</h6>
                                            </div>
                                            <div className="card-body pb-1">
                                                <div className="row align-items-center">
                                                    <div className="col-md-4">
                                                        <label className="form-label text-default fw-normal mb-3">Facebook</label>
                                                    </div>
                                                    <div className="col-md-8">
                                                        <div className="input-icon position-relative mb-3">
                                                            <input type="text" className="form-control" />
                                                            <span className="input-icon-addon">
                                                                <i className="ti ti-brand-facebook"></i>
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-default fw-normal mb-3">Twitter</label>
                                                    </div>
                                                    <div className="col-md-8">
                                                        <div className="input-icon position-relative mb-3">
                                                            <input type="text" className="form-control" />
                                                            <span className="input-icon-addon">
                                                                <i className="ti ti-brand-twitter"></i>
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-labe text-default fw-normall mb-3">Instagram</label>
                                                    </div>
                                                    <div className="col-md-8">
                                                        <div className="input-icon position-relative mb-3">
                                                            <input type="text" className="form-control" />
                                                            <span className="input-icon-addon">
                                                                <i className="ti ti-brand-instagram"></i>
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-default fw-normal mb-3">Linked in</label>
                                                    </div>
                                                    <div className="col-md-8">
                                                        <div className="input-icon position-relative mb-3">
                                                            <input type="text" className="form-control" />
                                                            <span className="input-icon-addon">
                                                                <i className="ti ti-brand-linkedin"></i>
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-default fw-normal mb-3">YouTube</label>
                                                    </div>
                                                    <div className="col-md-8">
                                                        <div className="input-icon position-relative mb-3">
                                                            <input type="text" className="form-control" />
                                                            <span className="input-icon-addon">
                                                                <i className="ti ti-brand-youtube"></i>
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Add Contact</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="new-group">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">New Group</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="d-flex justify-content-center align-items-center">
                                    <label htmlFor="avatar-upload" className="set-pro avatar avatar-xxl rounded-circle mb-3 p-1">
                                        <span className="avatar avatar-xl bg-transparent-dark rounded-circle"></span>
                                        <span className="add avatar avatar-sm d-flex justify-content-center align-items-center">
                                            <i className="ti ti-plus rounded-circle d-flex justify-content-center align-items-center"></i>
                                        </span>
                                    </label>
                                    <input type="file" id="avatar-upload" style={{ display: 'none' }} accept="image/*" />
                                </div>
                                <div className="row">
                                    <div className="col-lg-12">
                                        <label className="form-label">Group Name</label>
                                        <div className="input-icon mb-3 position-relative">
                                            <input type="text" value="" className="form-control" placeholder="First Name" />
                                            <span className="icon-addon">
                                                <i className="ti ti-users-group"></i>
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-lg-12">
                                        <label className="form-label">About</label>
                                        <div className="input-icon mb-3 position-relative">
                                            <input type="text" value="" className="form-control" placeholder="Last Name" />
                                            <span className="icon-addon">
                                                <i className="ti ti-info-octagon"></i>
                                            </span>
                                        </div>
                                    </div>
                                    <label className="form-label">Group Type</label>
                                    <div className="d-flex">

                                        <div className="form-check me-3">
                                            <input className="form-check-input" type="radio" name="mute" id="group1" />
                                            <label className="form-check-label" htmlFor="group1">Public</label>
                                        </div>
                                        <div className="form-check mb-3">
                                            <input className="form-check-input" type="radio" name="mute" id="group2" />
                                            <label className="form-check-label" htmlFor="group2">Private</label>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="button" className="btn btn-primary w-100" data-bs-toggle="modal" data-bs-target="#add-group">Next</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="group_voice">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header justify-content-center border-0">
                            <span className="model-icon bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                <i className="ti ti-phone-call"></i>
                            </span>
                            <h4 className="modal-title">Audio Calling...</h4>
                        </div>
                        <div className="modal-body pb-0">
                            <div className="card bg-light mb-0">
                                <div className="card-body d-flex justify-content-center">
                                    <div>
                                        <div className="d-flex justify-content-center avatar-group mb-2">
                                            <Link to="#" className=" ">
                                                <img src="/assets/img/profiles/avatar-06.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                            <Link to="#" className="">
                                                <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                            <Link to="#" className="">
                                                <img src="/assets/img/profiles/avatar-05.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                            <Link to="#" className="">
                                                <img src="/assets/img/profiles/avatar-03.jpg" className="rounded-circle" alt="user" />
                                            </Link>
                                        </div>
                                        <h6 className="fs-14">Edward Lietz, Aariyan Jose, Federico Wells, +1</h6>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer justify-content-center border-0">
                            <Link to="#" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2" data-bs-toggle="modal" data-bs-target="#voice_attend"><span>
                                <i className="ti ti-phone fs-20"></i>
                            </span></Link>
                            <Link to="#" data-bs-dismiss="modal" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center"><span>
                                <i className="ti ti-phone-off fs-20"></i>
                            </span></Link>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="add-group">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Add Members</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="search-wrap contact-search mb-3">
                                    <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Search" />
                                        <Link to="#" className="input-group-text"><i className="ti ti-search"></i></Link>
                                    </div>
                                </div>
                                <h6 className="mb-3 fw-medium fs-16">Contacts</h6>
                                <div className="contact-scroll contact-select mb-3">
                                    <div className="contact-user d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center">
                                            <div className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="image" />
                                            </div>
                                            <div className="ms-2">
                                                <h6>Aaryian Jose</h6>
                                                <p>App Developer</p>
                                            </div>
                                        </div>
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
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
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-toggle="modal" data-bs-target="#new-group">Previous</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Start Group</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="contact-details">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Contact Detail</h4>
                            <div className="d-flex align-items-center">
                                <div className="dropdown me-2">
                                    <Link className="d-block" to="#" data-bs-toggle="dropdown">
                                        <i className="ti ti-dots-vertical"></i>
                                    </Link>
                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-share-3 me-2"></i>Share</Link></li>
                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-edit me-2"></i>Edit</Link></li>
                                        <li><Link className="dropdown-item" to="#" data-bs-toggle="modal" data-bs-target="#block-user"><i className="ti ti-ban me-2"></i>Block</Link></li>
                                        <li><Link className="dropdown-item" to="#"><i className="ti ti-trash me-2"></i>Delete</Link></li>
                                    </ul>
                                </div>
                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                    <i className="ti ti-x"></i>
                                </button>
                            </div>
                        </div>
                        <div className="modal-body">
                            <div className="card bg-light shadow-none">
                                <div className="card-body pb-1">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <div className="d-flex align-items-center mb-3">
                                            <span className="avatar avatar-lg">
                                                <img src="/assets/img/profiles/avatar-01.jpg" className="rounded-circle" alt="img" />
                                            </span>
                                            <div className="ms-2">
                                                <h6>Aaryian Jose</h6>
                                                <p>App Developer</p>
                                            </div>
                                        </div>
                                        <div className="contact-actions d-flex align-items-center mb-3">
                                            <Link to="/chat" className="me-2"><i className="ti ti-message"></i></Link>
                                            <Link to="#" className="me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><i className="ti ti-phone"></i></Link>
                                            <Link to="#" className="me-2"><i className="ti ti-video"></i></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card border mb-3">
                                <div className="card-header border-bottom">
                                    <h6>Personal Information</h6>
                                </div>
                                <div className="card-body pb-1">
                                    <div className="mb-2">
                                        <div className="row align-items-center">
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-clock-hour-4 me-1"></i>Local Time</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">10:00 AM</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-calendar-event me-1"></i>Date of Birth</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">22 July 2024</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-phone me-1"></i>Phone Number</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">+20-482-038-29</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-mail me-1"></i>Email</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">aariyan@example.com</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-globe me-1"></i>Website Address</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">www.examplewebsite.com</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card border mb-0">
                                <div className="card-header border-bottom">
                                    <h6>Social Information</h6>
                                </div>
                                <div className="card-body pb-1">
                                    <div className="mb-2">
                                        <div className="row align-items-center">
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-brand-facebook me-1"></i>Facebook</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">www.facebook.com</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-brand-twitter me-1"></i>Twitter</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">www.twitter.com</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-brand-instagram me-1"></i>Instagram</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">www.instagram.com</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-brand-linkedin me-1"></i>Linkedin</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">www.linkedin.com</h6>
                                            </div>
                                            <div className="col-sm-6">
                                                <p className="mb-2 d-flex align-items-center"><i className="ti ti-brand-youtube me-1"></i>YouTube</p>
                                            </div>
                                            <div className="col-sm-6">
                                                <h6 className="fw-medium fs-14 mb-2">www.youtube.com</h6>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="group-logout">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Logout</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
                                <div className="block-wrap text-center mb-3">
                                    <span className="user-icon mb-3 mx-auto bg-transparent-danger">
                                        <i className="ti ti-logout-2 text-danger"></i>
                                    </span>
                                    <div className="d-flex justify-content-center align-items-center">
                                        <i className="ti ti-info-square-rounded me-1 fs-16"></i>
                                        <p className="text-gray-9">

                                            Only group admins will be notified that you left the group.
                                        </p>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Exit Group</button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>



            <div className="modal fade" id="report-group">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Report Wilbur Martinez</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
                                <div className="block-wrap text-center mb-3">
                                    <span className="user-icon mb-3 mx-auto bg-transparent-danger">
                                        <i className="ti ti-thumb-down text-danger"></i>
                                    </span>
                                    <div className="d-flex justify-content-center align-items-center mb-3   ">
                                        <p className="text-gray-9">
                                            If you block this contact and clear the chat, messages will only be removed from this device and your devices on the newer versions of DreamsChat
                                        </p>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <div className="form-check">
                                            <input className="form-check-input" type="checkbox" name="contact" />
                                        </div>
                                        <p className="text-gray-9">Block Contact and Clear Chat</p>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <Link to="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</Link>
                                    </div>
                                    <div className="col-6">
                                        <button type="submit" className="btn btn-primary w-100">Report</button>
                                    </div>
                                </div>
                            </form>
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
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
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
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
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
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/group-chat.html">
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

export default GroupChat;