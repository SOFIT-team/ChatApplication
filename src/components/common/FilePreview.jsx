import React from 'react';
import { resolveServerUrl } from '../../config/runtime.js';

const FilePreview = ({ fileUrl, fileType, fileName, className = '' }) => {
    const fullUrl = resolveServerUrl(fileUrl);

    if (fileType === 'image') {
        return (
            <div className={`chat-img ${className}`}>
                <div className="img-wrap">
                    <img src={fullUrl} alt={fileName || 'Image'} style={{ maxWidth: '300px', borderRadius: '8px' }} />
                    <div className="img-overlay">
                        <a href={fullUrl} target="_blank" rel="noopener noreferrer">
                            <i className="ti ti-eye"></i>
                        </a>
                        <a href={fullUrl} download>
                            <i className="ti ti-download"></i>
                        </a>
                    </div>
                </div>
            </div>
        );
    }

    if (fileType === 'video') {
        return (
            <div className={`message-video ${className}`}>
                <video width="300" controls style={{ borderRadius: '8px' }}>
                    <source src={fullUrl} type="video/mp4" />
                    Your browser does not support video.
                </video>
            </div>
        );
    }

    // Generic file
    return (
        <div className={`file-attach ${className}`}>
            <span className="file-icon">
                <i className="ti ti-files"></i>
            </span>
            <div className="ms-2 overflow-hidden">
                <h6 className="mb-1">{fileName || 'File'}</h6>
            </div>
            <a href={fullUrl} download className="download-icon">
                <i className="ti ti-download"></i>
            </a>
        </div>
    );
};

export default React.memo(FilePreview);
