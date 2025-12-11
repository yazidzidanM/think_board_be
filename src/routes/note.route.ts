import express, { Router } from "express";
import NoteControllers from "../controllers/note";

const router: Router = express.Router();

const noteController = new NoteControllers();

router.get("/", noteController.getAll);
router.post("/", noteController.create);
router.get("/:id", noteController.getById);
router.put("/:id", noteController.edit);
router.delete("/:id", noteController.delete);

export default router;
