import React from 'react';

const VideoCallModal = ({ callState, callType, remoteUser, isMuted, isCameraOff, formatDuration, localVideoRef, remoteVideoRef, endCall, toggleMute, toggleCamera, acceptCall, rejectCall, incomingData }) => {
    if (callState === 'idle') return null;

    // Incoming call ringing UI
    if (callState === 'ringing') {
        return (
            <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999 }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content bg-dark text-white text-center border-0">
                        <div className="modal-body py-5">
                            <div className="mb-4">
                                <img
                                    src={remoteUser?.avatar || '/assets/img/profiles/avatar-16.jpg'}
                                    alt={remoteUser?.name}
                                    className="rounded-circle"
                                    style={{ width: 100, height: 100, objectFit: 'cover' }}
                                />
                            </div>
                            <h4>{remoteUser?.name || 'Unknown'}</h4>
                            <p className="text-muted mb-4">
                                Incoming {callType === 'video' ? 'Video' : 'Voice'} Call...
                            </p>
                            <div className="d-flex justify-content-center gap-4">
                                <button
                                    className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ width: 60, height: 60 }}
                                    onClick={() => rejectCall(remoteUser?.id)}
                                >
                                    <i className="ti ti-phone-off fs-4"></i>
                                </button>
                                <button
                                    className="btn btn-success rounded-circle d-flex align-items-center justify-content-center"
                                    style={{ width: 60, height: 60 }}
                                    onClick={() => acceptCall(incomingData)}
                                >
                                    <i className="ti ti-phone fs-4"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Active call / calling UI
    return (
        <div className="modal d-block" style={{ backgroundColor: '#000', zIndex: 9999 }}>
            <div className="d-flex flex-column" style={{ height: '100vh' }}>
                {/* Remote video / avatar */}
                <div className="flex-fill position-relative d-flex align-items-center justify-content-center">
                    {callType === 'video' ? (
                        <video
                            ref={remoteVideoRef}
                            autoPlay
                            playsInline
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    ) : (
                        <div className="text-center text-white">
                            <img
                                src={remoteUser?.avatar || '/assets/img/profiles/avatar-16.jpg'}
                                alt={remoteUser?.name}
                                className="rounded-circle mb-3"
                                style={{ width: 120, height: 120, objectFit: 'cover' }}
                            />
                            <h3>{remoteUser?.name || 'Unknown'}</h3>
                            <p className="text-muted">
                                {callState === 'calling' ? 'Calling...' :
                                    callState === 'connected' ? formatDuration : 'Connecting...'}
                            </p>
                        </div>
                    )}

                    {/* Local video pip */}
                    {callType === 'video' && (
                        <div className="position-absolute" style={{ bottom: 100, right: 20, width: 150, borderRadius: 12, overflow: 'hidden', border: '2px solid rgba(255,255,255,0.3)' }}>
                            <video
                                ref={localVideoRef}
                                autoPlay
                                playsInline
                                muted
                                style={{ width: '100%', transform: 'scaleX(-1)' }}
                            />
                        </div>
                    )}

                    {/* Call info overlay */}
                    {callType === 'video' && (
                        <div className="position-absolute top-0 start-0 p-3 text-white">
                            <h5>{remoteUser?.name}</h5>
                            <span className="small">
                                {callState === 'calling' ? 'Calling...' :
                                    callState === 'connected' ? formatDuration : 'Connecting...'}
                            </span>
                        </div>
                    )}
                </div>

                {/* Controls */}
                <div className="d-flex justify-content-center align-items-center gap-4 py-4" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}>
                    <button
                        className={`btn ${isMuted ? 'btn-danger' : 'btn-outline-light'} rounded-circle d-flex align-items-center justify-content-center`}
                        style={{ width: 50, height: 50 }}
                        onClick={toggleMute}
                        title={isMuted ? 'Unmute' : 'Mute'}
                    >
                        <i className={`ti ${isMuted ? 'ti-microphone-off' : 'ti-microphone'}`}></i>
                    </button>

                    {callType === 'video' && (
                        <button
                            className={`btn ${isCameraOff ? 'btn-danger' : 'btn-outline-light'} rounded-circle d-flex align-items-center justify-content-center`}
                            style={{ width: 50, height: 50 }}
                            onClick={toggleCamera}
                            title={isCameraOff ? 'Turn on camera' : 'Turn off camera'}
                        >
                            <i className={`ti ${isCameraOff ? 'ti-video-off' : 'ti-video'}`}></i>
                        </button>
                    )}

                    <button
                        className="btn btn-danger rounded-circle d-flex align-items-center justify-content-center"
                        style={{ width: 60, height: 60 }}
                        onClick={() => endCall()}
                        title="End call"
                    >
                        <i className="ti ti-phone-off fs-4"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VideoCallModal;
