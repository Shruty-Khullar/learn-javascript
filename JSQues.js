const arr = [1, [2, 3], [4, [5, 6]]];
//method1
let arr1 = arr.flat(Infinity);
console.log(arr1);
//method2
function flattenArray(arr){
    const result = [];
    for(const item of arr){
        if(Array.isArray(item)){
            result.push(...flattenArray(item));
        } else {
            result.push(item);
        }
    }
    return result;
}
const arr2 = [1, [2, 3], [4, [5, 6]]];
const flatArray = flattenArray(arr2);
console.log(flatArray);

//deeply nested obj
const obj = {
  user: {
    name: "A",
    address: {
      city: "Delhi",
      pin: 110001
    }
  },
  active: true
};

function flattenObject(obj, parentKey="", result={}){
    for(const key of Object.keys(obj)){
        const newKey = parentKey ? `${parentKey}.${key}` : key;
        if(
            typeof obj[key] === "object" &&
            obj[key] !=null &&
            !Array.isArray(obj[key])
        ) {
            flattenObject(obj[key], newKey, result);
        } 

        else {
            result[newKey] = obj[key];
        }
    }
    return result;
}

const resObj = flattenObject(obj);
console.log(resObj);