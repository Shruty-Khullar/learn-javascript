const set1 = new Set();
set1.add(1);
set1.add(2);
set1.add(3);
console.log(set1);
console.log(set1.has(2));
console.log(set1.size);
console.log(set1.delete(2));

const set2 = new Set([1,2,3,4,5,6,6,1,2,33,89]);
console.log(set2);

for (let item of set2) {
  console.log(item);
}

//converting to arr
const arr = [...set2];

const nums = [1, 2, 3, 2];
const set = new Set(nums);
if (set.size !== nums.length) {
  console.log("Duplicates found");
} else {
  console.log("No duplicates");
}

const letters = new Set("hello");
console.log(letters); // Set(4) {"h", "e", "l", "o"}

const arr4 = [1, 1, 2, 3, 3];
const unique = [...new Set(arr4)];
console.log(unique); // [1, 2, 3]