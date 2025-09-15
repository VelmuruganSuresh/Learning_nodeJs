
async function divide(a , b) {
    try{
        if(b!=0) return a/b;
        else throw new Error("Can't be divide");
    }catch(err){
        console.log(err.message);
        return null;
    }
}

async function main() {
    console.log(await divide(2,4));
    console.log(await divide(2,0));
}
main();