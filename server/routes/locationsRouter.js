import express from 'express'
import { getAllLocations, getLocationById, getEventsByLocationId } from '../controllers/locationsController.js'

const router = express.Router()

router.get('/', getAllLocations)
router.get('/:id', getLocationById)
router.get('/:id/events', getEventsByLocationId)

export default router
