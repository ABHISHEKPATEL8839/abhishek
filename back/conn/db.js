import mongoose, { connect } from "mongoose";
import { MONGODB_URI } from "./conn.js";
mongoose.connect(MONGODB_URI)
.then(()=>{
    // console.log("server connected")
})
.catch(()=>{
    console.log("server not connected")
})
export default mongoose