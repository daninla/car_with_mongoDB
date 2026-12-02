const multer = require("multer");
const staticPath = require("../config/staticPath");

const storage = multer.diskStorage({
  destination: staticPath,
  filename(req, file, callback) {
    callback(null, `${Date.now()}-${file.originalname.toLowerCase()}`);
  },
});

exports.multerCarLogo = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const MIMETYPE_REGEX = /^image\/(jpeg|png|webp)$/i;
    if (!MIMETYPE_REGEX.test(file.mimetype)) {
      return cb(new Error("Допустимы только JPEG, PNG и WebP"));
    }
    cb(null, true);
  },
});
