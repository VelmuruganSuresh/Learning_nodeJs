const EventEmitter = require('events');

class MyEventEmitter extends EventEmitter{
    constructor(){
        super();
        this.greeting = 'hello';
    }

    greet(name){
        this.emit('greeting',`${this.greeting}`,`${name}`);
    }
}
    const myEventEmitter = new MyEventEmitter();
    myEventEmitter.on('greeting',(greetworld,input)=>{
        console.log(`greeting event`,input,greetworld);
    });

myEventEmitter.greet('Velmurugan');
