import mongoose, { Types } from "mongoose";

const note = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
})

export const Note = mongoose.model('Note', note)