import { MongoClient } from "mongodb";

const uri='mongodb://localhost:27017';
const client=new MongoClient(uri);


const rolesDB=async()=>
{
    const db=client.db('hotelusers');
    const collectionName="roles";
    const collections=await db.listCollections({name:collectionName}).toArray();
    if(collections.length===0)
    {
        await db.createCollection(collectionName,{
            validator:
            {
                $jsonSchema:
                {
                    bsonType:"object",
                    required:["role","description"],
                    properties:{
                        role:{
                        bsonType:"string",
                        },
                        description:
                        {
                            bsonType:"string",
                        }
                    }
                }
            }
        })
        console.log("created roles collection"); 
    }
    const roles=db.collection('roles');

     await roles.createIndex({ role: 1 }, { unique: true });

        try
        {
        const data=await roles.insertMany([
            {
                role:"admin",
                description:"Full accces in the website"
            },
            {
                role:"client",
                description:"Limited access"
            }
        ]);
        console.log("Result is inserted with ID",data.insertedIds);
      }
        catch(error)
        {
             if (error.code === 11000) 
            {
                console.log("Duplicate role");
            
            }
            else
            {
                throw error;
            }
        }

        const docs = await roles.find({}).toArray(); 
        console.log("roles:", docs);

}

const connectDB = async () => {
  try
  {
    await client.connect();
    await rolesDB();
  } 
  catch (error) 
  {
    console.error("Error in run", error);
  } 
  finally 
  {
    await client.close();
  }
};

connectDB();