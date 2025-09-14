

function delayTime(time){
    return new Promise((resolve)=>(setTimeout(resolve , time)));
}


delayTime(2000).then(()=>console.log("after 2sec...."));
console.log("end");



function divide(n1,n2){
    return new Promise((resolve,reject)=>{
        if(n2===0) reject("connot divide");
        else resolve(n1/n2);
    })
}


divide(10,0).then(result=>console.log(result,"this is result")).
            catch(error=>console.log(error,"this is error"));