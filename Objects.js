const person = {
  name: "Shruty",
  age: 25,
  city: "Bangalore"
};

console.log(person.age);
let personKey = "city";
console.log(person[personKey]);

person.country = "India";
person["phn"] = 1234567890;
console.log(person);
//delete person.city;
console.log("age" in person);
let personKey2 = "name"
console.log(personKey2 in person);

// for(let key in person){
//     console.log(key, person[key]);
// }

//Object.keys(obj), Object.values(obj), Object.entries(obj);
for(let key of Object.values(person)){
    console.log(key);
}

for(let key of Object.keys(person)){
    console.log(key);
}
console.log(Object.keys(person));
for(let entry of Object.entries(person)){
    console.log(`Key: ${entry[0]}, Value: ${entry[1]}`);
}

//IMP
for(let [key, val] of Object.entries(person)){
    console.log(key, val);
}

let str = "a,b,c,d,e,f,g,h";
let arr = str.split(',');
let obj = {};
for(let i=0;i<arr.length;i=i+2){
    obj[arr[i]] = arr[i+1];
}
console.log(obj);

const user = {
  name: "Shruty",
  address: {
    city: "Bangalore",
    pincode: 560001
  }
};

console.log(Object.keys(user), Object.keys(user.address));

const users = [
  { id: 1, name: "Amit", age: 24 },
  { id: 2, name: "Neha", age: 28 },
  { id: 3, name: "Ravi", age: 22 }
];
console.log(users[1].name);
users.forEach((ele) => console.log(ele));
console.log(users.filter((user)=> user.id==2));

//Object Destructuring 
const person3 = {
  name: "Shruty",
  age: 25
};

const {name: a, age, city3='Bangalorea'} = person3;
console.log(a);
console.log(city3);

const user5 = {
    name: "Shruty",
    address: {
        city: "Bangalore"
    }
}
const {address: {city}} = user5;
console.log(city);

//Spread Operator 
const item = {
    name: 'Pen',
    color: 'red',
    id: 3,
    subDetails: {
        brand: 'trimex',
        qualtiy: 'high'
    }
}

//spread creates shallow copy of an obj
const item2 = {...item};
console.log(item2);
item2.subDetails.quality = 'supreme';
//subobject was refering to same memory space;
console.log(item, item2);
item2.name = 'Pencil';
console.log(item, item2);

const House = {
    city: 'Bangalore',
    country: "india",
    pin: 123456,
    subDetail: {
        year: 2026,
        num: 123
    }
}
//Add property while copying:
const house2 = {
    ...House,
    loan: '12345'
}
//Update property while copying:
const house3 = {
    ...House,
    country: "Pakistan"
}
console.log(house2);
console.log(house3);

//Merge objects 
const house4 = {...house2, ...house3 };
console.log(house4);

//Useful when a nested value may not exist.
const user6 = {
  name: "Shruty"
};
console.log(user.address?.city); // undefined

//Use default value when value is null or undefined.
const user11 = {
  name: "Shruty",
  age: null
};
const ages = user.age ?? 18;
console.log(ages); // 18

const school = {
    name: "JMK",
    place: "pathankot",
    greet: function() {
        console.log(this.name);
    },
    details: {
        pin: 123
    }
}

school.greet();

//18. Convert object to JSON
const schoolJson = JSON.stringify(school);
console.log(schoolJson);
console.log(JSON.parse(schoolJson));

//creates shallow copy
const school1 = {};
Object.assign(school, school1);

const school10 = {
    name: "JMK",
    place: "pathankot",
}
//create Deep copy
const school4 = structuredClone(school10);
school4.place = "Delhi";
console.log(school, school4);

const school5 = JSON.parse(JSON.stringify(school4));
school5.city = "Haryana";
console.log(school4, school5);