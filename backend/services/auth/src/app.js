import express from 'express';
import router from '../routes/auth.route.js'

const app = express();
app.use(express.json());
app.use('/',router);

app.get('/', (req,res)=>{
    res.json({message: "This is auth"});
})
export default app;