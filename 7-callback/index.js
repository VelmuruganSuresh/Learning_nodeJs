
function profile(name,resume){
    console.log(`my name is ${name}`);
    resume();
}

const resume = ()=>{
    console.log("B.tech info \n google 2l");
}

profile("velmurugan",resume);