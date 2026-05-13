import http = require('http');
import * as fs from 'node:fs'
import * as path from "node:path";
const querystring = require('querystring');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req,res)=>{
    const {method, url, headers} = req;

    if(method === 'GET'){
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');

        if (url === '/') {
            const partHome = path.join(__dirname, 'home.html');

            fs.promises.readFile(partHome)
                .then(data => {
                    res.write(data);
                    res.end();
                })
                .catch(err => {
                    res.statusCode = 422;
                    res.end('Error loading about.html');
                })
            return;
        }
        if(url === '/about') {
            const partAbout = path.join(__dirname, 'about.html');

            fs.promises.readFile(partAbout)
                .then(data => {
                    res.write(data);
                    res.end();
                })
                .catch(err => {
                    res.statusCode = 422;
                    res.end('Error loading about.html');
                })
            return;
        }
        if (url === '/contact') {
            const partContact = path.join(__dirname, 'contact.html');

            fs.promises.readFile(partContact)
            .then(data => {
                res.write(data);
                res.end();
            })
            .catch(err => {
                res.statusCode = 422;
                res.end('Error loading about.contact');
            })
            return;
        }
    }

   /* if(method === 'GET' && url === '/'){
        const partHome = path.join(__dirname ,'home.html' );
        res.statusCode = 200;
        fs.readFile(partHome,(err,data)=>{
            if(err){
                req.statusCode = 404;
                console.error('Error reading file:', err);
            }
            res.write(data);
            res.end();
        })

        return;
    }
    if(method === 'GET' && url === '/about'){
        const partAbout = path.join(__dirname ,'about.html' );

        res.setHeader('Content-Type', 'text/html');
        res.statusCode = 200;

        fs.promises.readFile(partAbout)
        .then(data=>{
            res.write(data);
            res.end();
        })
        .catch(err=>{
            res.statusCode = 422;
            res.end('Error loading about.html');
        })
        return;
    }*/
    if(method == 'POST' && url === '/submit' ) {
        let body = ''

        req.on('data', (chunk) => {
            body += chunk.toString();
        })
        req.on('end', () => {
            const formData =  querystring.parse(body);
            const {name, email} = formData;

            console.log(name)

            if (!name || !email || name.trim() === '' || email.trim() === '') {
                throw new Error('Please enter a valid form');
            }
            res.setHeader('Content-Type', 'text/html' );
            res.write('<h1>Супер! Дані отримано:</h1>', )
            res.write(`
            <p><strong>Ім'я:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <br>
                <a href="/">Повернутися назад</a>)`)
            res.end();
        })

    }

})

server.listen(PORT, ()=>{
    console.log(`Server started at http://localhost:${PORT}`);
} );