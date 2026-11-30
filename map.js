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