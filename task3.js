function convertNumber(){
    const num = parseInt(document.getElementById("input1").value);
    const format = document.getElementById("formatselect").value;
    const resultDiv = document.getElementById("result");
  if(isNaN(num)){
    resultDiv.innerText = "Please enter a valid number";
    resultDiv.style.color ="red";
    return;
  }  
let result =" ";
if(format === "octal"){
    result = num.toString(8);

}else if(format === "hex"){
    result = num.toString(16);
}
resultDiv.style.color= "green";
resultDiv.innerText = `converted value: ${result}`;
}   