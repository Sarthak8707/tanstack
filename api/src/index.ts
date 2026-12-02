import express, { type Request, type Response } from "express";
import cors from "cors"
import { ID, Project, TablesDB } from "node-appwrite";
import { client } from "./appwrite.js";

const app = express();

app.use(express.json());
app.use(cors());

const tablesDB = new TablesDB(client);

const fn = async () => {
   try{

    // await tablesDB.createVarcharColumn({
    //     databaseId: "6b0ead7000294ef7f6eb", tableId: "20", key: "title", required: true, size: 10
    // })

     await tablesDB.createRow({
        databaseId: "6b0ead7000294ef7f6eb", tableId: "20", rowId: "2", data: {
            title: "try this",
        } 
     })

   }
   catch(err){
    console.log("table error:::", err);
   }
}

//fn();


// Get all the tasks

app.get("/tasks", async (req: Request, res: Response) => {
   
    const data = await tablesDB.listRows({
        databaseId: "6b0ead7000294ef7f6eb", tableId: "20"
    })
   
    return res.status(200).json(data);

})

app.post("/tasks", async (req: Request, res: Response) => {
    console.log("title::", typeof(req.body.title));
    await tablesDB.createRow({
        databaseId: "6b0ead7000294ef7f6eb", tableId: "20", rowId: ID.unique(), data: {
            title: req.body.title,
        } 
     })

     res.status(200).json("done")

})




app.listen(4000, () => {
    console.log("Server started ")
})