import express from "express";

const router = express.Router();

/* ************************************************************************* */
// Define Your API Routes Here
/* ************************************************************************* */

// Define item-related routes
import itemActions from "./modules/item/itemActions";
import { browse } from "./modules/program/programActions";
import { sayWelcome } from "./modules/say/sayActions";

router.get("/api/items", itemActions.browse);
router.get("/", sayWelcome);
router.get("/api/items/:id", itemActions.read);
router.post("/api/items", itemActions.add);
router.get("/api/programs", browse);

/* ************************************************************************* */

export default router;
