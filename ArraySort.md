In JavaScript, `sort()` is used to sort an array.

Your code:

```js
const nums = [10, 2, 5, 1];

nums.sort((a, b) => a - b);

console.log(nums); // [1, 2, 5, 10]
```

### Why use `(a, b) => a - b`?

By default, JavaScript sorts values as **strings**, not numbers.

So without compare function:

```js
const nums = [10, 2, 5, 1];

nums.sort();

console.log(nums); // [1, 10, 2, 5]
```

That happens because `"10"` comes before `"2"` alphabetically.

### Numeric ascending sort

```js
nums.sort((a, b) => a - b);
```

Meaning:

```js
a - b
```

If result is:

```js
negative  -> a comes before b
positive  -> b comes before a
0         -> order stays same
```

Example:

```js
10 - 2 = 8
```

Positive, so `2` comes before `10`.

### Numeric descending sort

```js
nums.sort((a, b) => b - a);

console.log(nums); // [10, 5, 2, 1]
```

### Important: `sort()` changes the original array

```js
const nums = [10, 2, 5, 1];

const sorted = nums.sort((a, b) => a - b);

console.log(nums);   // [1, 2, 5, 10]
console.log(sorted); // [1, 2, 5, 10]
```

Both are sorted because `sort()` mutates the array.

To keep the original array:

```js
const nums = [10, 2, 5, 1];

const sorted = [...nums].sort((a, b) => a - b);

console.log(nums);   // [10, 2, 5, 1]
console.log(sorted); // [1, 2, 5, 10]
```
