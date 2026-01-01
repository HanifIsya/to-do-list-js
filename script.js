const inputBox = document.getElementById("input-tugas");
const tombolTambah = document.getElementById("btn-tambah");
const daftarList = document.getElementById("list-tugas");

function tambahTugas() {
    if(inputBox.value === ''){
        alert("Tulis tugasnya dulu!");
    } else {
        let itemBaru = document.createElement("li");
        itemBaru.className = "bg-blue-50 p-3 rounded-lg shadow-sm border border-blue-100 flex justify-between items-center group";
        itemBaru.innerText = inputBox.value;

        let tombolHapus = document.createElement("span");
        tombolHapus.innerText = '❌';
        tombolHapus.className = "cursor-pointer hover:scale-110 transition opacity-50 group-hover:opacity-100"; 
        
        itemBaru.appendChild(tombolHapus);
        daftarList.appendChild(itemBaru);
    }
    inputBox.value = "";
    saveData(); 
}


function saveData(){
    localStorage.setItem("dataTugas", daftarList.innerHTML);
}


function showTask(){
    daftarList.innerHTML = localStorage.getItem("dataTugas");
}

tombolTambah.addEventListener("click", tambahTugas);

inputBox.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        tambahTugas();
    }
});


daftarList.addEventListener("click", function(e){
    
  
    if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove(); 
        saveData(); 
    }
    else if(e.target.tagName === "LI"){
        e.target.classList.toggle("line-through"); 
        e.target.classList.toggle("opacity-50");  
        saveData();
    }
}, false);


showTask();