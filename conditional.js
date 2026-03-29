let name = "Andu";
let age ="20";
if (name == "Andu"){
    console.log("You are allowed");
if (age >=18){
    console.log("allowed");
}
}
var a = 1
var b =3

let add2 = function(a,b){
    return a+b;
}
let result=add2(a,b);
console.log(result);

function* generatorFn(){
    yield "Field Print";
    yield "Second Print";
    yield 21;
    yield null;


}
console.log(generatorFn())

let generator = generatorFn()
console.log(generator.next().value);
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
console.log(generator.next());
