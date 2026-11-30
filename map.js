/*
coming to Map function in javascript that it will retun number if checking meet condiion  and we can pass number obsed on explicilly and by default it will be rettun undefinec datatype 
 it will trasform each element and it willcreate new array 
*/
const numbers = [1, 2, 3, 4, 5];

const result = numbers.map((num) => {
    if (num > 2) {
        return num * 2;
    }
    else{
        return num;
    }
});

console.log(result);
console.log("This is starting array with pass and fail!");
const _numbers = [10, 20, 30, 40];

const _result = numbers.map(num => {
    return num > 20 ? "Pass" : "Fail";
});
 
console.log(_result);
 const _mp = _result.map((element, index,arr) => {
  return `element:${element} index: ${index}  array:${arr}`;
})
console.log(`Length of result array: ${_result.length}`)
console.log(`-mapres: ${_mp}`)