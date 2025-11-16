console.log('JS #1. Домашнє завдання. Основи JavaScript: Працюємо зі змінними, типами даних');


let myNum = 10;
let myStr = 'some string';
let myBool = true;
let myArr = [1, 2, 3, 4, 5];
let myObj = {
    first: 'First Name',
    last: 'Last Name'
};

console.log('#1');
console.log('myNum:', myNum);
console.log('myStr:', myStr);
console.log('myBool:', myBool);
console.log('myArr:', myArr);
console.log('myObj:', myObj);


let decimal2 = myNum.toFixed(2);

console.log('\n#2');
console.log('decimal2:', decimal2);


let myBigInt = 123n;
myBigInt += 1n;

console.log('\n#3');
console.log('myBigInt:', myBigInt);
