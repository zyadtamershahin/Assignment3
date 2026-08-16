import {Router} from "express"
import { add_user, delete_user, filter_users, get_all_user, get_user, get_user_by_id, update_user } from "./user.service.js"
const router =Router()
router.post("/add-new-user",(req,res)=>{
    let user_data=add_user(req.body)
    res.json(user_data)
})
router.patch("/user-by-id/:id",(req,res)=>{
    let user_data=update_user(req.params,req.body)
    res.json(user_data)
})
router.delete("/delete-user/:id",(req,res)=>{
    let user_data=delete_user(req.params)
    res.json(user_data)
})
router.get("/get-user-by-name",(req,res)=>{
    let user_data=get_user(req.query)
    res.json(user_data)
})
router.get("/get-all-users",(req,res)=>{
    let user_data=get_all_user(req.query)
    res.json(user_data)
})
router.get("/filter-users",(req,res)=>{
    let user_data=filter_users(req.query)
    res.json(user_data)
})
router.get("/get-user-by-id-2/:id",(req,res)=>{
    let user_data=get_user_by_id(req.params)
    res.json(user_data)
})
export default router