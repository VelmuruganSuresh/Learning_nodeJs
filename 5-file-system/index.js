const { log } = require('console');
const fs = require('fs')
const path = require('path');

//sync way of file....

const dataFolder = path.join(__dirname,'data');
if(!fs.existsSync(dataFolder)){
    fs.mkdirSync(dataFolder);
    console.log("data folder is created");
}

const file = path.join(dataFolder,'example.txt');
fs.writeFileSync(file,"hello my dears");
console.log("file is created");

const readFileContent = fs.readFileSync(file,'utf-8');
console.log(readFileContent);

//Async way of file...

const asyncFile = path.join(dataFolder,'async-file.txt');

fs.writeFile(asyncFile,"hello asynchronous file...",(err)=>{
    if(err) throw err;
    console.log("file is created");

    fs.readFile(asyncFile,'utf-8',(err,data)=>{
        if(err) throw err;
        console.log("Async content:" ,data);

        fs.appendFile(asyncFile,'\nThe one Asynchronous',(err)=>{
            if(err) throw err;
            console.log("appended line in Aysnch");
        })

        
    })
    
})