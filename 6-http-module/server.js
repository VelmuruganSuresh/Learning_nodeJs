const http = require('http');

const server = http.createServer((req,res)=>{

    console.log(req,"requesting");
    res.writeHead(200,{"content-Type":"text/plain"});
    res.end("hello node js from http module");
});

const port = 3000;

server.listen(port,()=>{
    console.log(`now server is listenning ${port}`);
    
})