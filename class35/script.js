let arr = [365335,67644,56,7677,787,7587];

for(i=0; i<arr.length; i++){
    console.log(arr[i]);

}
for(const key in arr){
    console.log(arr[key]);
}
for(const element of arr){
    console.log(element);
}

arr.map((item)=>{
    console.log(item);

});
arr.forEach((item)=>{
    console.log(item);

});
arr.filter((item)=>{
    console.log(item);

});
arr.find((item)=>{
    if(item > 10){
        console.log(item);
    }
});
arr.findIndex((item)=>{
    console.log(item);

});

let arr2 = ["tamim", "iqbal", "mushfiq", "elias","hghgg", "gggh","yuryuryr"];
arr2.push("sakib");
console.log(arr2);
arr2.unshift("hamim");
console.log(arr2);
arr2.pop();
arr.shift();
console.log(arr2.at(1));
console.log(arr2.join("@"));
console.log(arr2.splice(1,3));
document.write(arr2);
console.log(arr2);
console.log(Array.isArray(arr2));
console.log(arr2.concat(arr));



