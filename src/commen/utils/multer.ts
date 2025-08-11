import { Request,Express } from "express";
import { diskStorage } from "multer";

interface MulterOptions {
    path: string;
    allowedFileTypes: string[];
}

export const uploadfile =({path='general',allowedFileTypes}:MulterOptions)=>{
    const storage= diskStorage({
        destination: `uploads/${path}`,
        filename: (_req, file, cb) => {
            const filename = `${Date.now()}-${file.originalname}`;
            cb(null, filename);
        },  
    })
    const fileFilter = (req:Request, file:Express.Multer.File, cb:Function) => {
        if (allowedFileTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error('Invalid file type'), false);
        }
    }
    return {
        
        fileFilter,
        storage
    }
};