

//EventEmitter is an object in Node.js that allows you to handle and respond to events

const EventEmitter = require('events');

const myEventEmitter = new EventEmitter();

myEventEmitter.on('greet',(name)=>{
    console.log(name);
})


myEventEmitter.emit('greet','velmurugan');