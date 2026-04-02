import { useState, useCallback, useRef } from 'react';
import { uploadFile } from '../services/api.js';

export function useFileUpload() {
    const [uploading, setUploading] = useState(false);
    const [progress, setProgress] = useState(0);
    const [preview, setPreview] = useState(null);
    const fileInputRef = useRef(null);

    const handleFileSelect = useCallback((file) => {
        if (!file) return;

        // Validate file size (10MB max)
        if (file.size > 10 * 1024 * 1024) {
            throw new Error('File size must be less than 10MB');
        }

        // Create preview
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setPreview({
                    url: e.target.result,
                    name: file.name,
                    type: 'image',
                    file
                });
            };
            reader.readAsDataURL(file);
        } else if (file.type.startsWith('video/')) {
            setPreview({
                url: URL.createObjectURL(file),
                name: file.name,
                type: 'video',
                file
            });
        } else {
            setPreview({
                url: null,
                name: file.name,
                type: 'file',
                size: (file.size / 1024).toFixed(1) + ' KB',
                file
            });
        }
    }, []);

    const upload = useCallback(async (file) => {
        const targetFile = file || preview?.file;
        if (!targetFile) return null;

        setUploading(true);
        setProgress(10);

        try {
            // Simulate progress since fetch doesn't support progress
            const progressInterval = setInterval(() => {
                setProgress(prev => Math.min(prev + 15, 90));
            }, 200);

            const result = await uploadFile(targetFile);

            clearInterval(progressInterval);
            setProgress(100);

            setTimeout(() => {
                setUploading(false);
                setProgress(0);
                setPreview(null);
            }, 500);

            return result;
        } catch (err) {
            setUploading(false);
            setProgress(0);
            throw err;
        }
    }, [preview]);

    const clearPreview = useCallback(() => {
        if (preview?.url && preview.type === 'video') {
            URL.revokeObjectURL(preview.url);
        }
        setPreview(null);
    }, [preview]);

    const openFilePicker = useCallback(() => {
        fileInputRef.current?.click();
    }, []);

    return {
        uploading,
        progress,
        preview,
        fileInputRef,
        handleFileSelect,
        upload,
        clearPreview,
        openFilePicker
    };
}
