import app from "./app.js";
import connectDB from "./db/connect.js";
import "dotenv/config";


connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log('Server is running on port 8000');
    })
})
