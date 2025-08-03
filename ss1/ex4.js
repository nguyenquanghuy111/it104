function check(x) {
    if(typeof x!== "number"){
        console.log(x + " không phải số");
        return;
    }
    if(x % 2 ===0){
        console.log(x + " là số chẵn");
    }else{
        console.log(x + " là số lẻ");
        
    }
}
check("h");
check(5);