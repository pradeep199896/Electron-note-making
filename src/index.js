
// console.log(window, "WINDOW");
// let fileContent = window.noteMaking.openFile();
// console.log(fileContent , "FILE CONTENT IN UI =>>>>>>>>>>>>")

// (async ()=>{
//     // console.log(window, "WINDOW");

// // console.log(fileContent , "FILE CONTENT IN UI =>>>>>>>>>>>>")
// })()

let openFile = document.getElementById('open_file');
let fileContentArea = document.getElementById('file_content');
let saveFile = document.getElementById('save_file');


openFile.addEventListener('click',async (event)=>{
let fileContent = await window.noteMaking.openFile();
fileContentArea.value = fileContent;
})

saveFile.addEventListener('click',async (event)=>{
let fileContent = await window.noteMaking.saveFile(fileContentArea.value);
})
