import { Schema, model } from 'mongoose';

const taskSchema = new Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  deadline: {
    type: Date
  },
  completion: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['A', 'D'],
    default: 'A'
  }
}, {
  timestamps: true
});

const Task = model('Task', taskSchema);

export default Task;