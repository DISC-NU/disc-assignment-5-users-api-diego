import express, { RequestHandler } from "express";
import multer from "multer";
import {
  getAllUsers,
  getUserByID,
  createUser,
  deleteUser,
  updateUser,
} from "../controllers/userController";

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

// Accept the picture under either field name ("profilePicture" or "image")
// and expose it as req.file, which the controllers read.
const uploadPicture: RequestHandler = (req, res, next) => {
  upload.fields([
    { name: "profilePicture", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ])(req, res, (err) => {
    if (err) {
      res.status(400).json({ error: err.message });
      return;
    }
    const files = req.files as
      | Record<string, Express.Multer.File[]>
      | undefined;
    req.file = files?.profilePicture?.[0] ?? files?.image?.[0];
    next();
  });
};

router.get("/", getAllUsers);
router.get("/:id", getUserByID);
router.post("/", uploadPicture, createUser);
router.put("/:id", uploadPicture, updateUser);
router.delete("/:id", deleteUser);

export default router;
