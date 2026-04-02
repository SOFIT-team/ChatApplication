import { useState, useRef, useCallback, useEffect } from 'react';
import { useSocket } from '../context/SocketContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export function useWebRTC() {
    const { socket } = useSocket();
    const { user } = useAuth();
    const [callState, setCallState] = useState('idle'); // idle, calling, ringing, connected, ended
    const [callType, setCallType] = useState(null); // voice, video
    const [remoteUser, setRemoteUser] = useState(null);
    const [isMuted, setIsMuted] = useState(false);
    const [isCameraOff, setIsCameraOff] = useState(false);
    const [callDuration, setCallDuration] = useState(0);

    const peerConnection = useRef(null);
    const localStream = useRef(null);
    const remoteStream = useRef(null);
    const localVideoRef = useRef(null);
    const remoteVideoRef = useRef(null);
    const timerRef = useRef(null);

    const ICE_SERVERS = {
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' },
            { urls: 'stun:stun1.l.google.com:19302' },
        ]
    };

    const cleanup = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        if (localStream.current) {
            localStream.current.getTracks().forEach(t => t.stop());
            localStream.current = null;
        }
        if (peerConnection.current) {
            peerConnection.current.close();
            peerConnection.current = null;
        }
        remoteStream.current = null;
        setCallDuration(0);
        setIsMuted(false);
        setIsCameraOff(false);
    }, []);

    const startTimer = useCallback(() => {
        setCallDuration(0);
        timerRef.current = setInterval(() => {
            setCallDuration(prev => prev + 1);
        }, 1000);
    }, []);

    const createPeerConnection = useCallback((targetUserId) => {
        const pc = new RTCPeerConnection(ICE_SERVERS);
        
        pc.onicecandidate = (event) => {
            if (event.candidate && socket) {
                socket.emit('call:ice-candidate', {
                    to: targetUserId,
                    candidate: event.candidate
                });
            }
        };

        pc.ontrack = (event) => {
            remoteStream.current = event.streams[0];
            if (remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = event.streams[0];
            }
        };

        pc.onconnectionstatechange = () => {
            if (pc.connectionState === 'connected') {
                setCallState('connected');
                startTimer();
            } else if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
                endCall(targetUserId);
            }
        };

        peerConnection.current = pc;
        return pc;
    }, [socket, startTimer]);

    // Initiate a call
    const initiateCall = useCallback(async (targetUser, type = 'video') => {
        try {
            setCallType(type);
            setRemoteUser(targetUser);
            setCallState('calling');

            const constraints = {
                audio: true,
                video: type === 'video'
            };
            localStream.current = await navigator.mediaDevices.getUserMedia(constraints);
            
            if (localVideoRef.current) {
                localVideoRef.current.srcObject = localStream.current;
            }

            const pc = createPeerConnection(targetUser.id);
            localStream.current.getTracks().forEach(track => {
                pc.addTrack(track, localStream.current);
            });

            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);

            socket.emit('call:initiate', {
                to: targetUser.id,
                from: user.id,
                fromName: user.name,
                fromAvatar: user.avatar,
                offer: offer,
                type
            });
        } catch (err) {
            console.error('Failed to initiate call:', err);
            cleanup();
            setCallState('idle');
        }
    }, [socket, user, createPeerConnection, cleanup]);

    // Accept an incoming call
    const acceptCall = useCallback(async (incomingData) => {
        try {
            setCallState('connected');
            
            const constraints = {
                audio: true,
                video: incomingData.type === 'video'
            };
            localStream.current = await navigator.mediaDevices.getUserMedia(constraints);
            
            if (localVideoRef.current) {
                localVideoRef.current.srcObject = localStream.current;
            }

            const pc = createPeerConnection(incomingData.from);
            localStream.current.getTracks().forEach(track => {
                pc.addTrack(track, localStream.current);
            });

            await pc.setRemoteDescription(new RTCSessionDescription(incomingData.offer));
            const answer = await pc.createAnswer();
            await pc.setLocalDescription(answer);

            socket.emit('call:accept', {
                to: incomingData.from,
                answer: answer
            });

            startTimer();
        } catch (err) {
            console.error('Failed to accept call:', err);
            cleanup();
            setCallState('idle');
        }
    }, [socket, createPeerConnection, cleanup, startTimer]);

    // Reject an incoming call
    const rejectCall = useCallback((fromUserId) => {
        socket?.emit('call:reject', { to: fromUserId });
        cleanup();
        setCallState('idle');
        setRemoteUser(null);
        setCallType(null);
    }, [socket, cleanup]);

    // End an active call
    const endCall = useCallback((targetUserId) => {
        const toId = targetUserId || remoteUser?.id;
        if (toId) {
            socket?.emit('call:end', { to: toId });
        }
        cleanup();
        setCallState('idle');
        setRemoteUser(null);
        setCallType(null);
    }, [socket, remoteUser, cleanup]);

    // Toggle mute
    const toggleMute = useCallback(() => {
        if (localStream.current) {
            const audioTrack = localStream.current.getAudioTracks()[0];
            if (audioTrack) {
                audioTrack.enabled = !audioTrack.enabled;
                setIsMuted(!audioTrack.enabled);
            }
        }
    }, []);

    // Toggle camera
    const toggleCamera = useCallback(() => {
        if (localStream.current) {
            const videoTrack = localStream.current.getVideoTracks()[0];
            if (videoTrack) {
                videoTrack.enabled = !videoTrack.enabled;
                setIsCameraOff(!videoTrack.enabled);
            }
        }
    }, []);

    // Listen for incoming calls and signaling
    useEffect(() => {
        if (!socket) return;

        const handleIncoming = (data) => {
            setRemoteUser({ id: data.from, name: data.fromName, avatar: data.fromAvatar });
            setCallType(data.type);
            setCallState('ringing');
            // Store the offer for acceptCall
            handleIncoming._incomingData = data;
        };

        const handleAccepted = async (data) => {
            if (peerConnection.current) {
                await peerConnection.current.setRemoteDescription(new RTCSessionDescription(data.answer));
            }
        };

        const handleRejected = () => {
            cleanup();
            setCallState('idle');
            setRemoteUser(null);
        };

        const handleEnded = () => {
            cleanup();
            setCallState('idle');
            setRemoteUser(null);
        };

        const handleIceCandidate = async (data) => {
            if (peerConnection.current && data.candidate) {
                try {
                    await peerConnection.current.addIceCandidate(new RTCIceCandidate(data.candidate));
                } catch (err) {
                    console.error('Error adding ICE candidate:', err);
                }
            }
        };

        socket.on('call:incoming', handleIncoming);
        socket.on('call:accepted', handleAccepted);
        socket.on('call:rejected', handleRejected);
        socket.on('call:ended', handleEnded);
        socket.on('call:ice-candidate', handleIceCandidate);

        return () => {
            socket.off('call:incoming', handleIncoming);
            socket.off('call:accepted', handleAccepted);
            socket.off('call:rejected', handleRejected);
            socket.off('call:ended', handleEnded);
            socket.off('call:ice-candidate', handleIceCandidate);
        };
    }, [socket, cleanup]);

    // Format call duration
    const formatDuration = useCallback((seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }, []);

    return {
        callState,
        callType,
        remoteUser,
        isMuted,
        isCameraOff,
        callDuration,
        formatDuration: formatDuration(callDuration),
        localVideoRef,
        remoteVideoRef,
        initiateCall,
        acceptCall,
        rejectCall,
        endCall,
        toggleMute,
        toggleCamera,
    };
}
