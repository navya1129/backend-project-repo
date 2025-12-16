

import express from 'express';
import student_router from './routers/student_router.js'
const app = express();
app.use(express.json());
app.use('/',student_router);
app.get('/',(req,res)=>{

    res.send("Server from backend");

})

app.listen(7007,()=>{

    console.log("Hello This is Deepthi")

})



// import http from 'http'
// const server = http.createServer((req,res)=>{
//     if(req.url === "/users"){
//         res.writeHead(200,{"content-type" : "text/plain"});
//         res.end(JSON.stringify({name:"thub"}));
//     }
//     else{
//         res.writeHead(200,{"content-type" : "text/plain"});
//         res.end("hello my friend");
//     }
// });
// server.listen(7007,()=>{
//     console.log('hello from backend %{500}');
// })
