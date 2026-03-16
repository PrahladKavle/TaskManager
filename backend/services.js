import { MongoClient, ObjectId } from 'mongodb';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.ATLAS_URI;
const client = new MongoClient(uri);

const dbName = 'taskmanager';

async function connectToDB() {
  if (!client.topology || !client.topology.isConnected()) {
    await client.connect();
  }
  console.log(client.db(dbName));
  return client.db(dbName);
}

async function getCollection(collectionName) {
  const db = await connectToDB();
  return db.collection(collectionName);
}

async function getAllTasks() {
  const collection = await getCollection('tasks');
  const filter = { status: "A" }; 
  const tasks = await collection.find(filter).toArray();
  return tasks;
}

async function createTask(data) {
  const collection = await getCollection('tasks');
  return collection.insertOne(data);
}

async function updateTask(id, data) {
  const collection = await getCollection('tasks');
  return collection.findOneAndUpdate(
    { _id: new ObjectId(id) },
    { $set: data },
    { returnDocument: 'after' }
  );
}

async function deleteTask(id) {
  const collection = await getCollection('tasks');
  return collection.updateOne(
    { _id: new ObjectId(id) },
    { $set: { status: "D" } }
  );
}

export default {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  ObjectId,
};