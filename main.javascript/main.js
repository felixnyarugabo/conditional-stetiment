document.getElementById("click").onclick = function(){
    let salary = Number(document.getElementById("salary").value);
    let place = document.getElementById("location").value;


if( place =="karibu" && salary >= 20000) {
document.getElementById("display").innerText ="payment:" + salary * 0.75;
}
else if(salary >= 10000 && place === "nairobi") {
document.getElementById("display").innerText="payment:" + salary * 0.85;

}
else {
    document.getElementById("display").innerText ="payment"  + salary; 
}
}







