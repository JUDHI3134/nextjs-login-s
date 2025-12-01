import { connect } from "mongoose";


let mongodbUrl = process.env.MONGODB_URI;

if (!mongodbUrl) {
    throw new Error("MongoDB URL not found")
}

let cached = global.mongoose;

if (!cached) {
    cached = global.mongoose = {conn: null, promise: null}
}

const connectDB = async () => {
    //first check cached has connection or not if then return 
    if (cached.conn) {
        return cached.conn
    }

    if (!cached.promise) {
        cached.promise = connect(mongodbUrl).then((c) => c.connection)
    }

    try {
        cached.conn = await cached.promise
    } catch (error) {
        throw error
    }

    return cached.conn
}

export default connectDB;

