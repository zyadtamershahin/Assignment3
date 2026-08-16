import fs from "fs"
import { stringify } from "querystring"
let user_arr = JSON.parse(fs.readFileSync("./src/module/data.json", "utf-8"))

export const add_user = (body) => {
    let { name, email } = body
    let user_data = user_arr.find((user) => user.email == email)
    let id = user_arr.length + 1
    if (user_data) {
        return { message: "Email already exists" }
    } else {
        user_arr.push({ id, name, email })
        fs.writeFileSync("./src/module/data.json", JSON.stringify(user_arr))
        return { message: "User added successfully" }
    }

}

export const update_user = (params, body) => {
    let { id } = params
    let { age, email, name } = body
    let user_data = user_arr.find((user) => user.id == id)
    if (!user_data) {
        return { message: "User not found" }
    }
    else {
        name ? user_data.name = name : null
        email ? user_data.email = email : null
        age ? user_data.age = age : null
        fs.writeFileSync("./src/module/data.json", JSON.stringify(user_arr))
        return { message: "User updated successfully" }
    }
}

export const delete_user = (params) => {
    let { id } = params
    let user_data = user_arr.findIndex((user) => user.id == id)
    if (user_data >= 0) {
        user_arr.splice(user_data, 1)
        fs.writeFileSync("./src/module/data.json", JSON.stringify(user_arr))
        return { message: "User deleted successfully" }
    } else {
        return { message: "User not found" }
    }
}

export const get_user = (query) => {
    let { name } = query
    let user_data=user_arr.find((user)=>user.name==name)
    if(user_data){
        return user_data
    }else{
        return{message:"User not found"}
    }
}

export const get_all_user =()=>{
    return user_arr
}

export const filter_users=(query)=>{
    let {age} = query
    let user_data=user_arr.filter((user)=>user.age>=age)
    if(user_data.length>0){
        return user_data
    }else{
        return{message:"no user found"}
    }
}

export const get_user_by_id=(params)=>{
    let {id} = params
    let user_data=user_arr.find((user)=>user.id==id)
    if(user_data){
        return user_data
    }else{
        return {"message":"User not found"}
    }
}