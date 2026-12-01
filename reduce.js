const numbers = [10, 20, 30, 40];

const result = numbers.reduce(
    (accumulator, currentValue, currentIndex, array) => {

        console.log("Accumulator:", accumulator);
        console.log("Current Value:", currentValue);
        console.log("Current Index:", currentIndex);
        console.log("Original Array:", array);

        return accumulator + currentValue;

    }, 0
);

console.log("Final Result:", result);

const _number = [20,10,30,40,45,28,12];
 const _res = _number.reduce((ac,current, index, arr) => {
    return ac+ current;
 }, 0);
 console.log(`result reduce method: ${_res}`);