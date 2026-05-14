import express from 'express'
import cors from 'cors';
import studentApp from './routes/studentRoutes';

const app = express();

app.use(express.json());
app.use(cors());

app.use(studentApp);

app.get('/',(request,response)=>{
  response.json({'message' : "RESPONSE SUCCESSFULLY"});
})

export default app;