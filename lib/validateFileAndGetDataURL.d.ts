export type MimeType = 'image/png' | 'image/jpeg' | 'application/pdf';
export type FileValidityAndDataURLResult = {
    isValid: boolean;
    dataURL: string | ArrayBuffer | null;
};
/**
 * Returns an object containing a property that says if the mime type of given file is valid and a property with the reader data URL
 */
export declare function validateFileAndGetDataURL(file: Blob, type: MimeType): Promise<FileValidityAndDataURLResult>;
