


// ----------------------------humburger menu------------------------------


let menu = document.querySelector("#menu-icon");
let navlist = document.querySelector(".navlist");

menu.onclick = () => {
menu.classList.toggle('fa-x');
navlist.classList.toggle('open');

}



// --------------------------------------darkmode------------------------------------






const toggleBtn = document.getElementById("toggleBtn");
let nav1 = document.getElementById("nav1");







if(localStorage.getItem('darkMode') === 'enabled') {


document.body.classList.add('dark-them');
document.body.classList.add('dark-mode');
toggleBtn.classList.toggle = "الوضع النهاري";



}









toggleBtn.addEventListener('click', () =>{

document.body.classList.toggle('dark-mode');
document.body.classList.toggle('dark-them');




if(document.body.classList.contains('dark-mode')) {

toggleBtn.textContent = "الوضع النهاري";



localStorage.setItem('darkMode', 'enabled');
 


}
else{
toggleBtn.textContent = "الوضع الليلي";


localStorage.setItem('darkMode', 'disabled');





}


});





// --------------------------send massege whatsapp --------------------------



function sendToWhatsapp()
{



let name = document.getElementById("name").value;
let Email = document.getElementById("email").value;
let number = "+218";

let input1 = document.getElementById("input1").value;
let input2 = document.getElementById("input2").value;
let input3 = document.getElementById("input3").value;
let input4 = document.getElementById("input4").value;
let input5 = document.getElementById("input5").value;
let input6 = document.getElementById("input6").value;
let input7 = document.getElementById("input7").value;
let input8 = document.getElementById("input8").value;
let input9 = document.getElementById("input9").value;
let input10 = document.getElementById("input10").value;
let input11 = document.getElementById("input11").value;
let input12 = document.getElementById("input12").value;
let input13 = document.getElementById("input13").value;
let input14 = document.getElementById("input14").value;



let url = "https://wa.me/" + number + "?text="
+ "الاسم الكامل : " + name + "%0a"
+ "البريد اللالكتروني :" + Email + "%0a"



window.open(url, '_blank').focus();



}




 function sendToWhatsapp2(){

let name = document.getElementById("name").value;
let Email = document.getElementById("email").value;
let number = "+218 916678171";

let input1 = document.getElementById("input1").value;
let input2 = document.getElementById("input2").value;
let input3 = document.getElementById("input3").value;
let input4 = document.getElementById("input4").value;
let input5 = document.getElementById("input5").value;
let input6 = document.getElementById("input6").value;


let url = "https://wa.me/" + number + "?text="
+ "الاسم الكامل : " + name + "%0a"
+ "البريد اللالكتروني :" + Email + "%0a"
+ "ما طبيعة شركتك ؟ وما الخدمات التي تقدمها  :" + input1 + "%0a"
+ "اسم الشركة :" + input2 + "%0a"
+ "ما الهدف من التصميم :" + input3 + "%0a"
+ "اين يستخدم التصميم :" + input4 + "%0a"
+ "هل لديك شعار حالي :" + input5 + "%0a"
+ "هل تريد هوية كاملة ام جزئية :" + input6 + "%0a"


window.open(url, '_blank').focus();


 }





 function sendToWhatsapp3(){

let name = document.getElementById("name").value;
let Email = document.getElementById("email").value;
let number = "+218 916678171";

let input1 = document.getElementById("input1").value;
let input2 = document.getElementById("input2").value;
let input3 = document.getElementById("input3").value;
let input4 = document.getElementById("input4").value;
let input5 = document.getElementById("input5").value;
let input6 = document.getElementById("input6").value;
let input7 = document.getElementById("input7").value;
let input8 = document.getElementById("input8").value;
let input9 = document.getElementById("input9").value;
let input10 = document.getElementById("input10").value;
let input11 = document.getElementById("input11").value;
let input12 = document.getElementById("input12").value;
let input13 = document.getElementById("input13").value;
let input14 = document.getElementById("input14").value;


let url = "https://wa.me/" + number + "?text="
+ "الاسم الكامل : " + name + "%0a"
+ "البريد اللالكتروني :" + Email + "%0a"
+ "ما طبيعة شركتك ؟ وما الخدمات التي تقدمها  :" + input1 + "%0a"
+ "اسم الشركة :" + input2 + "%0a"
+ "ما هو الجمهور المستهدف :" + input3 + "%0a"
+ "ما الهدف من الموقع :" + input4 + "%0a"
+ "ما اللغة المتطلبة:" + input5 + "%0a"
+ "ما الصفحات التي ترغبها:" + input6 + "%0a"
+ "هل المحتوى نصوص جاهزة ام تحتاج كتابته ؟ :" + input7 + "%0a"
+ "هل لديك صور او ملفات خاصة بالموقع ؟ :" + input8 + "%0a"
+ "هل لديك شعار او هوية بصرية ؟:" + input9 + "%0a"
+ "هل تفضل تصميم (بسيط , عصري , رسمي) :" + input10 + "%0a"
+ "هل لديك استضافة و دومين ؟:" + input11 + "%0a"
+ ": هل تحتاج شهادة حماية SSL ?" + input12 + "%0a"
+ ": متى تريد اطلاق الموقع" + input13 + "%0a"
+ ": هل تحتاج صيانة او دعم فني للموقع ؟" + input14 + "%0a"


window.open(url, '_blank').focus();


 }
























function ReportBtnWhatsApp(){


let name2 = document.getElementById("name2").value;
let Email2 = document.getElementById("email2").value;
let report = document.getElementById("report").value;
let number2 = "+218";


let url = "https://wa.me/" + number2 + "?text="

+ "الاسم الكامل : " + name2 + "%0a"
+ "البريد اللالكتروني :" + Email2 + "%0a"
+ "التقرير :" + report + "%0a"



window.open(url, '_blank').focus();




}




//--------------------------------------------- scroll top btn--------------------------------------------



const toTop = document.querySelector(".toTop");

window.addEventListener("scroll", () => {

if(window.scrollY > 90){

toTop.style.opacity = "1";

}
else{
toTop.style.opacity = "0";

}



})

toTop.addEventListener('click', () => {


window.scrollTo(0, 0);

})



// ---------------------------------cookies ---------------------------
