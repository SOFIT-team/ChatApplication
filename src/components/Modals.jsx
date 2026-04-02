import React from 'react';
import { Link } from 'react-router-dom';

const Modals = () => {
    return (
        <>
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
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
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
                                                <input type="text" className="form-control datetimepicker" />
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
                                                        <label className="form-label text-default fw-normal mb-3">Linked
                                                            in</label>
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
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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
                                        <a href="javascript:void(0);" className="input-group-text"><i className="ti ti-search"></i></a>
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
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></a>
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></a>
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
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></a>
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></a>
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
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></a>
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></a>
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
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><span><i className="ti ti-phone"></i></span></a>
                                            <a href="#" className="model-icon bg-light d-flex justify-content-center align-items-center rounded-circle" data-bs-toggle="modal" data-bs-target="#video-call"><span><i className="ti ti-video"></i></span></a>
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal fade" id="edit-contact">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Edit Contact</h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="mb-3">
                                            <label className="form-label">First Name</label>
                                            <div className="input-icon position-relative">
                                                <input type="text" className="form-control" value="Aaryian" />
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
                                                <input type="text" className="form-control" value="Jose" />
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
                                                <input type="text" className="form-control" value="+20-482-038-29" />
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
                                                <input type="text" className="form-control datetimepicker" value="03-09-1999" />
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
                                                <input type="text" className="form-control" value="www.examplewebsite.com" />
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
                                                            <input type="text" className="form-control" value="www.facebook.com" />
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
                                                            <input type="text" className="form-control" value="www.twitter.com" />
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
                                                            <input type="text" className="form-control" value="www.instagram.com" />
                                                            <span className="input-icon-addon">
                                                                <i className="ti ti-brand-instagram"></i>
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="col-md-4">
                                                        <label className="form-label text-default fw-normal mb-3">Linked
                                                            in</label>
                                                    </div>
                                                    <div className="col-md-8">
                                                        <div className="input-icon position-relative mb-3">
                                                            <input type="text" className="form-control" value="www.linkedin.com" />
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
                                                            <input type="text" className="form-control" value="www.youtube.com" />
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
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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

            <div className="modal fade" id="contact-details">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">Contact Detail</h4>
                            <div className="d-flex align-items-center">
                                <div className="dropdown me-2">
                                    <a className="d-block" href="#" data-bs-toggle="dropdown">
                                        <i className="ti ti-dots-vertical"></i>
                                    </a>
                                    <ul className="dropdown-menu dropdown-menu-end p-3">
                                        <li><a className="dropdown-item" href="#"><i className="ti ti-share-3 me-2"></i>Share</a>
                                        </li>
                                        <li><a className="dropdown-item" href="#" data-bs-toggle="modal" data-bs-target="#edit-contact"><i className="ti ti-edit me-2"></i>Edit</a></li>
                                        <li><a className="dropdown-item" href="#" data-bs-toggle="modal" data-bs-target="#block-user"><i className="ti ti-ban me-2"></i>Block</a></li>
                                        <li><a className="dropdown-item" href="#"><i className="ti ti-trash me-2"></i>Delete</a>
                                        </li>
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
                                    <div className="d-flex align-items-center justify-content-between flex-wrap">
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
                                            <a href="javascript:void(0);" className="me-2" data-bs-toggle="modal" data-bs-target="#voice_call"><i className="ti ti-phone"></i></a>
                                            <a href="javascript:void(0);" className="me-2" data-bs-toggle="modal" data-bs-target="#video-call"><i className="ti ti-video"></i></a>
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
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="search-wrap contact-search mb-3">
                                    <div className="input-group">
                                        <input type="text" className="form-control" placeholder="Search" />
                                        <a href="javascript:void(0);" className="input-group-text"><i className="ti ti-search"></i></a>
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
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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
                                    <p className="text-grya-9">Clearing or deleting entire chats will only remove messages from
                                        this device and your devices on the newer versions of DreamsChat.</p>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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
                            <a href="javascript:void(0);" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2" data-bs-toggle="modal" data-bs-target="#voice_attend">
                                <i className="ti ti-phone fs-20"></i>
                            </a>
                            <a href="javascript:void(0);" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center" data-bs-dismiss="modal" aria-label="close">
                                <i className="ti ti-phone-off fs-20"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal fade" id="voice_attend" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header d-flex border-0 pb-0">
                            <div className="card bg-transparent-dark flex-fill border mb-3">
                                <div className="card-body d-flex justify-content-between p-3 flex-wrap row-gap-3">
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
                                        <a href="javascript:void(0);" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white" data-bs-toggle="modal" data-bs-target="#voice_group">
                                            <i className="ti ti-user-plus"></i>
                                        </a>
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
                                <a href="javascript:void(0);" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                    <i className="ti ti-microphone"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-volume"></i>
                                </a>
                                <a href="javascript:void(0);" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                    <i className="ti ti-phone"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-maximize"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-dots"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal fade" id="voice_group" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-hidden="true">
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
                                                <a href="javascript:void(0);" data-bs-toggle="modal" className="badge badge-danger badge-sm">Leave</a>
                                            </div>
                                        </div>
                                        <div className="col-lg-3">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex">
                                                    <span className="user-add bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                                        6
                                                    </span>
                                                    <a href="javascript:void(0);" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white">
                                                        <i className="ti ti-user-plus"></i>
                                                    </a>
                                                </div>
                                                <div className="row justify-content-center">
                                                    <div className="layout-tab d-flex justify-content-center ">
                                                        <div className="nav nav-pills inner-tab " id="pills-tab2" role="tablist">
                                                            <div className="nav-item me-0" role="presentation">
                                                                <a href="#" className="nav-link bg-white text-gray p-0 fs-16 me-2" id="pills-single1-tab" data-bs-toggle="pill" data-bs-target="#pills-single1" role="tab" aria-controls="pills-single1" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-square"></i>
                                                                </a>
                                                            </div>
                                                            <div className="nav-item" role="presentation">
                                                                <a href="#" className="nav-link active bg-white text-gray p-0 fs-16" id="pills-group1-tab" data-bs-toggle="pill" data-bs-target="#pills-group1" role="tab" aria-controls="pills-group1" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-layout-grid"></i>
                                                                </a>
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
                                <div className="tab-pane fade" id="pills-single1" role="tabpanel" aria-labelledby="pills-single1-tab">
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
                                <div className="tab-pane fade active show" id="pills-group1" role="tabpanel" aria-labelledby="pills-group1-tab">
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
                                <a href="javascript:void(0);" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                    <i className="ti ti-microphone"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-volume"></i>
                                </a>
                                <a href="javascript:void(0);" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                    <i className="ti ti-phone"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-maximize"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-dots"></i>
                                </a>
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
                            <a href="javascript:void(0);" data-bs-toggle="modal" data-bs-target="#start-video-call" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2">
                                <i className="ti ti-phone fs-20"></i>
                            </a>
                            <a href="javascript:void(0);" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center" data-bs-dismiss="modal" aria-label="close">
                                <i className="ti ti-phone-off fs-20"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal video-call-popup fade" id="start-video-call" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-hidden="true">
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
                                        <a href="javascript:void(0);" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white" data-bs-toggle="modal" data-bs-target="#video_group">
                                            <i className="ti ti-user-plus"></i>
                                        </a>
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
                                <a href="javascript:void(0);" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                    <i className="ti ti-microphone"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-volume"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll mute-video d-flex align-items-center justify-content-center">
                                    <i className="ti ti-video"></i>
                                </a>
                                <a href="javascript:void(0);" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                    <i className="ti ti-phone"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-mood-smile"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-maximize"></i>
                                </a>
                                <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                    <i className="ti ti-dots"></i>
                                </a>
                            </div>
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
                                                <a href="javascript:void(0);" data-bs-toggle="modal" className="badge badge-danger badge-sm">Leave</a>
                                            </div>
                                        </div>
                                        <div className="col-lg-2 col-sm-12">
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div className="d-flex">
                                                    <span className="user-add bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                                        6
                                                    </span>
                                                    <a href="javascript:void(0);" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white">
                                                        <i className="ti ti-user-plus"></i>
                                                    </a>
                                                </div>
                                                <div className="row justify-content-center">
                                                    <div className="layout-tab d-flex justify-content-center ">
                                                        <div className="nav nav-pills inner-tab " id="pills-tab3" role="tablist">
                                                            <div className="nav-item me-0" role="presentation">
                                                                <a href="#" className="nav-link bg-white text-gray p-0 fs-16 me-2" id="pills-single2-tab" data-bs-toggle="pill" data-bs-target="#pills-single2" role="tab" aria-controls="pills-single2" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-square"></i>
                                                                </a>
                                                            </div>
                                                            <div className="nav-item" role="presentation">
                                                                <a href="#" className="nav-link active bg-white text-gray p-0 fs-16" id="pills-group2-tab" data-bs-toggle="pill" data-bs-target="#pills-group2" role="tab" aria-controls="pills-group2" aria-selected="false" tabIndex="-1">
                                                                    <i className="ti ti-layout-grid"></i>
                                                                </a>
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
                                    <a href="javascript:void(0);" className="call-controll mute-bt d-flex align-items-center justify-content-center">
                                        <i className="ti ti-microphone"></i>
                                    </a>
                                    <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-volume"></i>
                                    </a>
                                    <a href="javascript:void(0);" className="call-controll mute-video d-flex align-items-center justify-content-center">
                                        <i className="ti ti-video"></i>
                                    </a>
                                    <a href="javascript:void(0);" data-bs-dismiss="modal" className="call-controll call-decline d-flex align-items-center justify-content-center">
                                        <i className="ti ti-phone"></i>
                                    </a>
                                    <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-mood-smile"></i>
                                    </a>
                                    <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-maximize"></i>
                                    </a>
                                    <a href="javascript:void(0);" className="call-controll d-flex align-items-center justify-content-center">
                                        <i className="ti ti-dots"></i>
                                    </a>
                                </div>
                            </div>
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
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/index.html">
                                <div className="block-wrap text-center mb-3">
                                    <span className="user-icon mb-3 mx-auto bg-transparent-info">
                                        <i className="ti ti-user-off text-info"></i>
                                    </span>
                                    <p className="text-grya-9">Blocked contacts will no longer be able to call you or send you
                                        messages.</p>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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
                                    <input type="file" id="avatar-upload" style={{ "display": "none" }} accept="image/*" />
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
                                            <input className="form-check-input" type="radio" name="mute" id="mute1" />
                                            <label className="form-check-label" htmlFor="mute1">Public</label>
                                        </div>
                                        <div className="form-check mb-3">
                                            <input className="form-check-input" type="radio" name="mute" id="mute2" />
                                            <label className="form-check-label" htmlFor="mute2">Private</label>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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
                                        <a href="javascript:void(0);" className="input-group-text"><i className="ti ti-search"></i></a>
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
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-toggle="modal" data-bs-target="#new-group">Previous</a>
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
                                                <a href="javascript:void(0);" className="btn btn-outline-primary">Unmute</a>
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
                                                <a href="javascript:void(0);" className="btn btn-outline-primary">Unmute</a>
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
                                                <a href="javascript:void(0);" className="btn btn-outline-primary">Unmute</a>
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
                                                <a href="javascript:void(0);" className="btn btn-outline-primary">Unmute</a>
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
                                            I understand that deleting my account is irreversible and all my data will be
                                            permanently deleted.
                                        </p>
                                    </div>
                                </div>
                                <div className="row g-3">
                                    <div className="col-6">
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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
                                        <a href="#" className="btn btn-outline-primary w-100" data-bs-dismiss="modal" aria-label="Close">Cancel</a>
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

            <div className="modal fade" id="message-delete">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h4 className="modal-title">
                                Delete Chat
                            </h4>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close">
                                <i className="ti ti-x"></i>
                            </button>
                        </div>
                        <div className="modal-body">
                            <form action="https://dreamschat.dreamstechnologies.com/html/template/chat.html">
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" defaultChecked name="delete-chat" id="delete-for-me" />
                                    <label className="form-check-label" htmlFor="delete-for-me">Delete For Me</label>
                                </div>
                                <div className="form-check mb-3">
                                    <input className="form-check-input" type="radio" name="delete-chat" id="delete-for-everyone" />
                                    <label className="form-check-label" htmlFor="delete-for-everyone">Delete For Everyone</label>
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

            <div className="modal fade" id="voice_call">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header justify-content-center border-0">
                            <span className="model-icon bg-primary d-flex justify-content-center align-items-center rounded-circle me-2">
                                <i className="ti ti-microphone"></i>
                            </span>
                            <h4 className="modal-title">Voice Calling...</h4>
                        </div>
                        <div className="modal-body pb-0">
                            <div className="card bg-light mb-2">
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
                        <div className="modal-footer justify-content-center border-0 pt-0">
                            <Link to="#" data-bs-toggle="modal" data-bs-target="#start-voice-call" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2">
                                <i className="ti ti-phone fs-20"></i>
                            </Link>
                            <Link to="#" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center" data-bs-dismiss="modal" aria-label="close">
                                <i className="ti ti-phone-off fs-20"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal voice-call-popup fade" id="start-voice-call" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header d-flex border-0 pb-0">
                            <div className="card bg-transparent-dark flex-fill border">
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
                                        <Link to="#" className="user-add bg-primary rounded d-flex justify-content-center align-items-center text-white">
                                            <i className="ti ti-user-plus"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-body border-0 pt-0">
                            <div className="video-call-view br-8 overflow-hidden position-relative h-300 d-flex align-items-center justify-content-center">
                                <div className="bg-soft-primary mx-auto default-profile rounded-circle d-flex align-items-center justify-content-center">
                                    <span className="avatar  avatar-xxl rounded-circle bg-primary ">RG</span>
                                </div>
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
                            <Link to="#" data-bs-toggle="modal" data-bs-target="#start-video-call" className="voice-icon btn btn-success rounded-circle d-flex justify-content-center align-items-center me-2">
                                <i className="ti ti-phone fs-20"></i>
                            </Link>
                            <Link to="#" className="voice-icon btn btn-danger rounded-circle d-flex justify-content-center align-items-center" data-bs-dismiss="modal" aria-label="close">
                                <i className="ti ti-phone-off fs-20"></i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="modal video-call-popup fade" id="start-video-call" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex="-1" aria-hidden="true">
                <div className="modal-dialog modal-xl modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header d-flex border-0 pb-0">
                            <div className="card bg-transparent-dark flex-fill border">
                                <div className="card-body d-flex justify-content-between flex-wrap gap-2">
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
                                            <input type="text" defaultValue="" className="form-control" />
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
                            <form action="/">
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

export default Modals;