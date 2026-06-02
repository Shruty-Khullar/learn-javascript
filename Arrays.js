
const arr1 = [];
arr1.push(1);
arr1.push(true);
arr1.push("Shruty");
arr1.pop();
console.log(arr1);
arr1.unshift(9);
console.log(arr1);
arr1.shift();

const matrix = [
  [1, 2],
  [3, 4],
  [5, 6]
];
console.log(matrix[0]);
console.log(matrix);
console.log(matrix[0][1]);

const arr2 = new Array(5);
console.log(arr2);

const arr3 = new Array(5).fill(0);
console.log(arr3);

//useful for graphs dsa 
const n = 8;
const visited = new Array(n).fill(false);
visited[2] = true;
console.log(visited);

//Array from string
const str = "hello";
const strArray = str.split('');
console.log(strArray);

const arr4 = Array.from('Shruty');
console.log(arr4);

const arr5 = Array.from({length:5}, (_,i)=>i);
console.log(arr5);

const arr6 = Array.from('Shruty', (i,_)=>i);
console.log(arr6);

//2D Matrix
const row = 4
const col = 3; 
const arr7 = Array.from({length: row}, ()=> new Array(col).fill(0));
console.log(arr7);

//slice() is used to copy a part of an array. It does not change the original array. arr.slice(startIndex, endIndex) ->endIndex is excluded
const arr8 = [1,2,3,4,5,"Shruty",true,9,0];
const arr9 = arr8.slice(1,7);
console.log(arr9);
//slice from 2 to end of array
console.log(arr9.slice(2)); 
//Example 3: last elements using negative index - take last 2 elements
console.log(arr9.slice(-2));

//join() is used to convert an array into a string. It does not change the original array. - arr.join(separator). If you don’t pass anything, default separator is comma ,
const words = ["I", "love", "JS"];
console.log(words.join());
console.log(words.join(""));
console.log(words.join(" "));
console.log(words.join("-"));

//splice() - Adds/removes/replaces. Changes original.
const arr10 = [10, 20, 30, 40];
arr10.splice(1, 2); // removes 20, 30
console.log(arr10); // [10, 40]

//Search and check;
let arr12 = [5, 10, 15, 20];
let arr13 = arr12.find((curr) => curr>10);
console.log(arr13);

let fruits = ["apple", "banana", "mango"];
console.log(fruits.includes("apple"));
console.log(arr12.indexOf(20));

//Sort 
const arr11 = [10, 7, 2, 8, 9, 4, 6, 5, 3];
arr11.sort((a,b) => a-b); 
console.log(arr11);
arr11.sort((a,b)=> b-a);
console.log(arr11);

let nums3 = [1, 2, 3];
nums3.reverse();
console.log(nums3);

let arr18 = [1,2,3,4,5,6];
let arr14 = [7,8,9,1,2];
let arr15 = arr18.concat(arr14);
console.log(arr15);
let arr19 = arr15.map((curr)=> curr*2);
console.log(arr19);
let sum = arr15.reduce((acc, curr) => acc+curr, 0);
console.log(sum);

let arr16 = ['Shruty', 'Sameer', 'Annie', 'Bella', 'Zoie', 'Sejal'];
arr16.forEach((curr) => console.log(curr.startsWith('S')));
const arr17 = arr16.filter((curr) => curr.startsWith('S'));
console.log(arr17);

