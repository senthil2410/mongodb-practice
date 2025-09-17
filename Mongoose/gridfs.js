import express from "express";
import mongoose from "mongoose";
import connectDb from "./config/db.js";
import multer from "multer";
import { GridFSBucket, ObjectId } from "mongodb";

const app = express();
const upload = multer();

connectDb();

const connection = mongoose.connection;
let bucket;

connection.on("open", () => 
{
  console.log("Mongodb connected");

  bucket = new GridFSBucket(connection.db, {
    bucketName: "images",
  });
});

app.post("/uploadimages", upload.single("file"), (req, res) => 
 {
  if (!req.file) 
  {
    res.status(400).json({ error: "No file found" });
  }

  const uploadStream = bucket.openUploadStream(req.file.originalname);

  uploadStream.end(req.file.buffer);

  uploadStream.on("finish", () => 
  {
    res.status(201).json({ message: "File upload sucessfully" });
  });

  uploadStream.on("error", () => 
  {
    res.status(500).send("Internal server error");
  });
});

app.get("/getimages/:fileId", (req, res) => 
{
  try {
    const fileId = req.params.fileId;
  
    res.attachment("downloadimage.jpeg");


    const downloadStream = bucket.openDownloadStream(new ObjectId(fileId));

    downloadStream.pipe(res);

    downloadStream.on("error", (err) => 
    {
      if (err) 
      {
        console.log(err);
      }
      res.status(500).send("Internal server error");
    });
  } catch (error) 
  {
    console.log(error);
  }
});

app.listen(8000, () => {
  console.log("Server running on port 3000");
});
