import instance from "../../api/axiosconfig"
import { loaduser,removeuser } from "../reducers/userSlice"

export const asyncCurrentUser = () => async (dispatch,getState) =>{
    try {
       const user = JSON.parse(localStorage.getItem("user"))
       if(user) dispatch(loaduser(user))
       else  console.log("user not logged in!!")
    } catch (err) {
        console.error(err)
    }
}
export const asynclogoutUser = (user) => async (dispatch,getState) =>{
    try {
       localStorage.removeItem("user")
       dispatch(removeuser())
       console.log("user is logged out")
    } catch (err) {
        console.error(err)
    }
}
export const asyncloginUser = (user) => async (dispatch,getState) =>{
    try {
       const {data} = await instance.get(`/users?username=${user.username}&password=${user.password}`)
       localStorage.setItem("user",JSON.stringify(data[0]))
       dispatch(asyncCurrentUser())
    } catch (err) {
        console.error(err)
    }
}

export const asyncRegisterUser = (user) => async (dispatch,getState) =>{
    try {
       const res = await instance.post('/users',user) 
    } catch (err) {
        console.error(err)
    }
}
export const asyncUpdateUser = (id,user) => async (dispatch,getState) =>{
    try {
       const {data} = await instance.patch(`/users/${id}`,user) 
       localStorage.setItem("user",JSON.stringify(data))
       dispatch(asyncCurrentUser())
    } catch (err) {
        console.error(err)
    }
}

