let s1 = "Shruty";
console.log(s1);
let message = `Hi ${s1}`;
console.log(message);
console.log(message.length);
console.log(message[0]);

//Strings are immutable
let s2 = "Karnataka";
s2[2] = 'm';
console.log(s2);
//Instead, create a new string:
s2 = s2.slice(0,2) + 'm' + s2.slice(3);
console.log(s2);

let s3 = "Hello";
console.log(s3.toUpperCase());
console.log(s3.toLowerCase());

let s4 = "        Hi   ";
//Removes spaces from start and end.
console.log(s4.trim());

let s5 = "Hello I am Shruty llo";
console.log(s5.includes('llo'));
console.log(s5.indexOf('llo'));
console.log(s5.startsWith('He'));

//substring(start, end) -> end included 
let str2 = "JavaScript";
console.log(str2.substring(0, 4)); // Java

let arr = ["I", "Am", "Shruty"];
console.log(arr.join(" "));
console.log(arr.join(""));

let str3 = "Whats Up! My Name,  is Shruty";
for(let char of str3){
    console.log(char);
}
for(let char of str3.split()){
    console.log(char);
}

//reverse words in a sentense 
const sent = "Hi I am Shruty and   I work in   Oracle";
const sentArr = sent.split(' ');
const sentWithoutSpace = sentArr.filter((ele) => ele != '');
sentWithoutSpace.reverse();
console.log(sentWithoutSpace.join(' '));

console.log(sent.split(' ').filter((word)=> word!='').reverse().join(' '));

const text = 'a,b,c,d,e,f'
console.log(text.split(','));
const text2 = 'a-b-s-d-e-r-rf';
console.log(text2.split('-').join('&'));

let str100 = "Whats Up! My Name,  is Shruty";
console.log(str100.split(' '));
let str99 = [1,2,3,4,5,6];
console.log(str99.join(''));


