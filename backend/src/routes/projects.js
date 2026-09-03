import express from 'express'
import mongoose from 'mongoose'
import { Project } from '../models/Project.js'

export const projectsRouter = express.Router()

projectsRouter.get('/', async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 })
    res.json(projects)
  } catch (error) {
    next(error)
  }
})

projectsRouter.post('/', async (req, res, next) => {
  try {
    const project = await Project.create({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
    })

    res.status(201).json(project)
  } catch (error) {
    next(error)
  }
})

projectsRouter.patch('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Projekt nie istnieje.' })
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true },
    )

    if (!project) {
      return res.status(404).json({ message: 'Projekt nie istnieje.' })
    }

    res.json(project)
  } catch (error) {
    next(error)
  }
})

projectsRouter.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({ message: 'Projekt nie istnieje.' })
    }

    const project = await Project.findByIdAndDelete(req.params.id)

    if (!project) {
      return res.status(404).json({ message: 'Projekt nie istnieje.' })
    }

    res.status(204).send()
  } catch (error) {
    next(error)
  }
})
