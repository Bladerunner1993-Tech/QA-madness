// Function declaration
function calcArea(width, height) {
    return width * height;
  }
  console.log(calcArea(5, 10));
  
  // Function expression
  const calcArea2 = function(width, height) {
    return width * height;
  };
  console.log(calcArea2(5, 10));
  
  // Arrow function
  const calcArea3 = (width, height) => width * height;
  console.log(calcArea3(5, 10));