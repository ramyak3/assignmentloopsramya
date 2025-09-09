// for loop
//syntax
// for (initilization; condition; increment/decrement) {

// }

for (let i = 1; i<0 ; i+= 2 ){
    console.log("count: "+  i);
}

let k = 1;

while (k <= 0){
    console.log("count: "+  k);
    k++;
}

// do while

 let j = 1;
 do{
    console.log("do while loop count: "+  j);
j ++;
}while (j <= 7);


let i = 0;

do {
  console.log("do while count:" + i);
  i++;
} while (i < 10);




//break

let text = "";

for (let i = 0; i < 10; i++) {
  if (i === 2) {
    break;
  }
  text += "The number is " + i + "<br>";
}



let day;
switch (new Date().getDay()) {
  case 0:
    day = "Sunday";
    break;
  case 1:
    day = "Monday";
    break;
  case 2:
    day = "Tuesday";
    break;
  case 3:
    day = "Wednesday";
    break;
  case 4:
    day = "Thursday";
    break;
  case 5:
    day = "Friday";
    break;
  case 6:
    day = "Saturday";
}


//continue

let p = "";

for (let i = 1; i < 10; i++) {
  if (i === 3) {
    continue;
  }
  p += i * 10 + "<br>";
}
