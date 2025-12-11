import { Request, Response } from "express"
import { Note } from "../models/note.model"

export default class NoteControllers {
  async create(req: Request, res: Response) {
    try {
      const { title, description } = req.body
      console.log(req.body)
      const note = await Note.create({ title, description })
      res.status(200).json({note})
    } catch (error) {
      res.status(500).json(error)
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const notes = await Note.find()
      res.status(200).json(notes)
    } catch (error) {
      res.status(500).json(error)
    }
  }
  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const note = await Note.findById(id)
      res.status(200).json(note)
    } catch (error) {
      res.status(500).json(error)
    }
  }

  async edit(req: Request, res: Response) {
    try {
      const { id } = req.params
      const { title, description } = req.body
      const note = await Note.findByIdAndUpdate(id, { title, description }, { new: true })
      res.status(200).json(note)
    } catch (error) {
      res.status(500).json(error)
    }
  } 

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params
      const note = await Note.findByIdAndDelete(id)
      res.status(200).json(note)
    } catch (error) {
      res.status(500).json(error)
    }
  }
}