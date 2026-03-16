import mongoose from 'mongoose';
import Task from './models.js'; // Assuming you defined a Mongoose model
import dotenv from 'dotenv';
dotenv.config();

async function findAllTasks() {
  return Task.find({ status: 'A' });
}

async function createTask(data) {
  return Task.create(data);
}

async function updTask(id, data) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return Task.findByIdAndUpdate(id, data, { new: true });
}

async function delTask(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  return Task.findByIdAndUpdate(id, { status: 'D' }, { new: true });
}

export default {
  findAllTasks,
  createTask,
  updTask,
  delTask,
};
