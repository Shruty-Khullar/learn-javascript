function Operation(operation){
    return function(num1){
        return function(num2){
            if(operation=="sum") return num1 + num2;
            else if(operation=="multiply") return num1 * num2;
            else if(operation=="subtract") return num1 - num2;
            else return num1/num2; 
        }
    }
}

const call1 = Operation("sum")(1)(2);
console.log(call1);
const call2 = Operation("multiply")(3)(2);
const call3 = Operation()(9)(3);
console.log(call2, call3);

//infinite currying

function InfCurrying(a){
    return function (b) {
        if(b) return InfCurrying(a + b);
        else return a;
    } 
}
console.log(InfCurrying(2)(3)());
console.log(InfCurrying(3)(4)(5)(6)(7)(8)());
