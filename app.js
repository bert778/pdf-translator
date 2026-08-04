let pdf;


async function loadPDF(){


let file =
document
.getElementById("file")
.files[0];


if(!file){

alert("请选择PDF");

return;

}


let data =
await file.arrayBuffer();



pdf =
await pdfjsLib
.getDocument(data)
.promise;



showPage(1);


}



async function showPage(num){


let page =
await pdf.getPage(num);



let viewport =
page.getViewport({
scale:2
});



let canvas =
document.createElement("canvas");


let ctx =
canvas.getContext("2d");



canvas.width=
viewport.width;


canvas.height=
viewport.height;



await page.render({

canvasContext:ctx,

viewport

}).promise;



document
.getElementById("page")
.innerHTML="";


document
.getElementById("page")
.appendChild(canvas);



let text =
await page.getTextContent();



let str =
text.items
.map(
i=>i.str
)
.join("\n");



document
.getElementById("text")
.innerHTML=str;



translate(str);


}



async function translate(text){


document
.getElementById("cn")
.innerHTML=
"正在翻译...";



try{


let url =
"https://api.mymemory.translated.net/get?q="
+
encodeURIComponent(text)
+
"&langpair=ja|zh-CN";



let response =
await fetch(url);



let data =
await response.json();



let result =
data.responseData.translatedText;



document
.getElementById("cn")
.innerHTML=
result;



}

catch(e){


document
.getElementById("cn")
.innerHTML=
"翻译失败："+e;


}


}