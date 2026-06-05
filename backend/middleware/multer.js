import multer from "multer";

const storage = multer.memoryStorage(); // Store files in memory (RAM), no local folder

const upload = multer({ storage }).any(); // Accept any field name dynamically

export default upload;
