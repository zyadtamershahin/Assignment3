import express from "express"
import fs from "fs"
import user_router from "./src/module/user.controller.js"

const app=express()
app.use(express.json())
app.use(user_router)
app.listen(3000,()=>{
    console.log("server is running on port 3000")
})