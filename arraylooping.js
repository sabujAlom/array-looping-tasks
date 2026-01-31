// Tasks -1
// Write a JavaScript code to reverse the array colors without using the reverse method.

// Input: const colors = ['red', 'blue', 'green', 'yellow', 'orange']

// Output:

// ['orange', 'yellow', 'green', 'blue', 'red']


const colors = ['red', 'blue', 'green', 'yellow', 'orange'];
// console.log(colors);

let colorsreverse =[];
for(let i = colors.length - 1; i >= 0; i--){
    colorsreverse.push(colors[i]);
}
// console.log(colorsreverse);










/* 
Task 2
Write a JavaScript code to get the even numbers from an array using any looping technique.

Input: const numbers = [12, 98, 5, 41, 23, 78, 46];

Output:

[12, 98, 76, 46]
*/
  const numbers = [12, 98, 5, 41, 23, 78, 46];
  let evennumbers = [];
  for(let i =0; i < numbers.length ; i++){
    if(numbers[i] % 2 ===0){
        evennumbers.push(numbers[i])

    }

  }
  // console.log(evennumbers);



  //secking odd numbers
  const num = [ 21, 45, 12, 70, 75, 11, 16, 49]
  let oddnum = [];
  for(let i = 0; i < num.length; i++){
    if(num[i] % 2 !==0){
      oddnum.push(num[i]);
    }
    
    
  }
  console.log(oddnum);

  