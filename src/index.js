const { log } = require('console');
const http = require('http');

const server = http.createServer((req,res)=>{
    res.writeHead(200,{'content-type': 'text/plain'});
    res.end('Hello Folks!');
    console.log("server is running on http://localhost:7600");
    
});
server.listen(7600);