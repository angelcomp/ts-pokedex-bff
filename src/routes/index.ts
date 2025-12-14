import { Router } from "express";
import { getPokemon } from "../controllers/pokemonsController";
import { getBerry } from "../controllers/berriesController";

const router = Router()

router.get('/pokemon/:id', getPokemon)

router.get('/berry/:id', getBerry)

export default router