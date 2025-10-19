import http from "http";
import {data}  from "./data.js";
import url from "url";

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    // const newdata = data.filter((x) => x.is_open_to_public);

    // 1.
    if (req.method === "GET" && parsedUrl.pathname === "/") {
        res.writeHead(200,{"Content-Type": "text/plain"});
        res.end("Welcome");

        // 2.
    } else if (req.method === "GET" && parsedUrl.pathname === "/time") {
        const date =new Date();
        const month = date.getMonth()+1;
        const year = date.getFullYear();
        const day = date.getDate();
        res.writeHead(200, { "Content-Type": "text/plain" });

        res.end(`Current Date: ${year}-${month}-${day}. Full Date: ${date.toISOString()}`);

        // 3
    } else if(req.method === "GET" && parsedUrl.pathname === "/hello") {
        const name = parsedUrl.query.name;
        res.writeHead(200, {"Content-Type": "text/plain"});

        if (name) {
            res.end("Hello, " + name);
        } else {
            res.writeHead(400, { "Content-Type": "text/plain" });
            res.end("Error: Please provide a 'name' query parameter (e.g., /hello?name=Masha).");
        }


        // 4
    } else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Not Found");
    }
});

server.listen(3000,()=>{
    console.log("Server running on port 3000");
});
