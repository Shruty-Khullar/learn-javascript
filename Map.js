//In JavaScript, Map is a data structure used to store key-value pairs.
//Use Map when you frequently add, remove, or look up key-value data:
const map = new Map();
map.set("name", "Shruty");
map.set("age", 25);
map.set("dob", 26042001);
map.set(1, "allowed");
console.log(map.get("name"));
console.log(map);
console.log(map.has('age'));
map.delete(1);
console.log(map.size);

for(let entries of map.keys()){
    console.log(entries);
}
for(let values of map.values()){
    console.log(values);
}

for(let [key, value] of map.entries()){
    console.log(key, value);
}

const map2 = new Map([
    ["name", "Shruty"],
    ["age", 19]
])

const arr = [1,2,3,5,6,7,1,2,4,5,1,1,2];
const freq = new Map();
for(let num of arr){
    freq.set(num, (freq.get(num) || 0)+1);
}
console.log(freq);

//convert map to array 
const arr2 = [...freq];
console.log(arr2);
const obj = Object.fromEntries(freq);
console.log(obj);

const obj2 = {
    name: 'Alex',
    height: 126,
    weight: 72
}
const map3 = new Map();
for(let [key, val] of Object.entries(obj2)){
    map3.set(key, val);
}
console.log(map3);


// map.set("a", 1);
// map.set("b", 2);

// console.log(map.get("a")); // 1
// console.log(map.has("b")); // true

// map.delete("a");

// console.log(map.size); // 1