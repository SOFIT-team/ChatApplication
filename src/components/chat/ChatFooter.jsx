import React, { useState, useRef, useCallback } from 'react';
import { useChat } from '../../context/ChatContext.jsx';
import { useSocket } from '../../context/SocketContext.jsx';
import { useFileUpload } from '../../hooks/useFileUpload.js';

const ChatFooter = () => {
    const { activeChat, sendMsg } = useChat();
    const { emitTyping, emitStopTyping } = useSocket();
    const { uploading, progress, preview, fileInputRef, handleFileSelect, upload, clearPreview } = useFileUpload();
    const [text, setText] = useState('');
    const [sending, setSending] = useState(false);
    const typingTimeoutRef = useRef(null);
    const inputRef = useRef(null);

    const handleTyping = useCallback(() => {
        if (!activeChat) return;
        emitTyping(activeChat.id);

        if (typingTimeoutRef.current) {
            clearTimeout(typingTimeoutRef.current);
        }
        typingTimeoutRef.current = setTimeout(() => {
            emitStopTyping(activeChat.id);
        }, 2000);
    }, [activeChat, emitTyping, emitStopTyping]);

    const handleSend = async (e) => {
        e?.preventDefault();
        if ((!text.trim() && !preview) || sending || !activeChat) return;

        setSending(true);
        try {
            let fileUrl = null;
            let fileType = null;

            if (preview) {
                const result = await upload();
                if (result) {
                    fileUrl = result.fileUrl;
                    fileType = result.fileType;
                }
            }

            await sendMsg(text.trim() || null, fileUrl, fileType);
            setText('');
            clearPreview();
            
            if (typingTimeoutRef.current) {
                clearTimeout(typingTimeoutRef.current);
            }
            emitStopTyping(activeChat.id);
            inputRef.current?.focus();
        } catch (err) {
            console.error('Send failed:', err);
        } finally {
            setSending(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files[0];
        if (file) handleFileSelect(file);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    if (!activeChat) return null;

    return (
        <div className="chat-footer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
        >
            {/* File preview bar */}
            {preview && (
                <div className="d-flex align-items-center p-2 border-bottom gap-2">
                    {preview.type === 'image' && (
                        <img src={preview.url} alt="Preview" style={{ height: 60, borderRadius: 8 }} />
                    )}
                    {preview.type === 'video' && (
                        <div className="d-flex align-items-center">
                            <i className="ti ti-video fs-4 me-2"></i>
                            <span className="small">{preview.name}</span>
                        </div>
                    )}
                    {preview.type === 'file' && (
                        <div className="d-flex align-items-center">
                            <i className="ti ti-file fs-4 me-2"></i>
                            <span className="small">{preview.name} ({preview.size})</span>
                        </div>
                    )}
                    <button className="btn btn-sm btn-outline-danger ms-auto" onClick={clearPreview}>
                        <i className="ti ti-x"></i>
                    </button>
                </div>
            )}

            {/* Upload progress */}
            {uploading && (
                <div className="px-3 pt-2">
                    <div className="progress" style={{ height: 4 }}>
                        <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                    </div>
                </div>
            )}

            <form onSubmit={handleSend}>
                <div className="smile-foot">
                    <div className="chat-action-btns">
                        <ul>
                            <li className="share-action">
                                <a href="#" onClick={(e) => { e.preventDefault(); fileInputRef.current?.click(); }}>
                                    <i className="ti ti-paperclip"></i>
                                </a>
                            </li>
                            <li>
                                <a href="#" onClick={(e) => { e.preventDefault(); /* emoji picker future */ }}>
                                    <i className="ti ti-mood-smile"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="chat-search-group">
                    <div className="form-group">
                        <input
                            ref={inputRef}
                            type="text"
                            className="form-control chat_form"
                            placeholder="Type your message here..."
                            value={text}
                            onChange={(e) => { setText(e.target.value); handleTyping(); }}
                            onKeyDown={handleKeyDown}
                            disabled={sending}
                            autoComplete="off"
                        />
                    </div>
                </div>
                <div className="chat-send-btn">
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={(!text.trim() && !preview) || sending}
                    >
                        <i className={`ti ${sending ? 'ti-loader-2 ti-spin' : 'ti-brand-telegram'}`}></i>
                    </button>
                </div>
            </form>

            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*,video/*,.pdf,.doc,.docx,.zip,.rar"
                style={{ display: 'none' }}
                onChange={(e) => { if (e.target.files[0]) handleFileSelect(e.target.files[0]); }}
            />
        </div>
    );
};

export default ChatFooter;
