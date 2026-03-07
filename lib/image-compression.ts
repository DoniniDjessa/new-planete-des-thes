import imageCompression from 'browser-image-compression';

export async function compressImage(file: File): Promise<File> {
    const options = {
        maxSizeMB: 0.2,          // Aggressive compression, target 200KB max
        maxWidthOrHeight: 800,   // Resize to a reasonable web dimension
        useWebWorker: true,
        initialQuality: 0.7,     // Starting quality
        alwaysKeepResolution: false
    };

    try {
        const compressedFile = await imageCompression(file, options);
        console.log(`Original size: ${(file.size / 1024 / 1024).toFixed(2)} MB`);
        console.log(`Compressed size: ${(compressedFile.size / 1024 / 1024).toFixed(2)} MB`);
        return compressedFile;
    } catch (error) {
        console.error('Error compressing image:', error);
        throw error;
    }
}
