const http=require("http");
http.createServer((req,res)=>{
    res.end("This is server side application");
}).listen(3000);