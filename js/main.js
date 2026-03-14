"use strict"
let sectionAdd = document.querySelector("#sectionAdd");
let image = document.querySelector("#photo-profile");
let fullName = document.querySelector("#fname");
let number = document.querySelector("#number");
let email = document.querySelector("#mail");
let address = document.querySelector("#address");
let group = document.querySelector("#group");
let notes = document.querySelector("#notes");
let checkFavorite = document.querySelector("#checkDefault");
let checkEmergency = document.querySelector("#checkEmergency");
let phoneNumber = [];
let favNumber = [];
let emaNumber = [];
let btnupdate = document.getElementById("updateContent")
let btnsave = document.getElementById("saveContent")
if(localStorage.getItem("phoneNumber")){
    phoneNumber = JSON.parse(localStorage.getItem("phoneNumber"))
    displaynumber()
    displayemanum()
    displayfavnum()
    count()
}
// noNumber()
function addNumber(){
    let listNumber = {
        fName : fullName.value,
        numbers: number.value,
        email : email.value,
        address : address.value,
        group : group.value,
        notes: notes.value,
        checkFavorite: checkFavorite.checked,
        checkEmergency: checkEmergency.checked,
    }
    phoneNumber.push(listNumber);
    localStorage.setItem("phoneNumber", JSON.stringify(phoneNumber));
    displayemanum()
    displayfavnum()
    displaynumber()
    count()
};


function count() {
    document.querySelector("#total").innerHTML = phoneNumber.length;
    document.getElementById("favorites").innerHTML = favNumber.length;
    document.getElementById("emergency").innerHTML = emaNumber.length;
}

function displaynumber(){
    let blackBox = "";
    for(let i = 0; i < phoneNumber.length;i++){
        blackBox += `
        <div class="col-md-6">
            <div class="card bg-white rounded-4">
                <div class="p-3">
                    <div class="d-flex align-items-center gap-2 ">
                        <div class="imgProf rounded-3 d-flex justify-content-center align-items-center">
                            <span class="fw-bold text-white">${phoneNumber[i].fName[0]}</span>
                        </div>
                        <div>
                            <h3 class="h6 fw-bold mb-2 text-secondary">${phoneNumber[i].fName}</h3>
                            <div>
                                <span class="d-inline-block phone rounded-3"><i class="fa-solid fa-phone"></i></span>
                                <span class="text-secondary">${phoneNumber[i].numbers}</span>
                            </div>
                        </div>
                    </div>
                    <div class="my-1">
                        <span class="envelope rounded-3 d-inline-block"><i class="fa-solid fa-envelope"></i></span>
                        <span class="text-secondary">${phoneNumber[i].email}</span>
                    </div>
                    <div class="my-1">
                        <span class="location rounded-3 d-inline-block"><i class="fa-solid fa-location-dot"></i></span>
                        <span class="text-secondary">${phoneNumber[i].address}</span>
                    </div>
                    <span class="group mt-1 rounded-3">${phoneNumber[i].group}</span>
                </div>
                <div class="icons mt-1 p-3 d-flex justify-content-between align-items-center w-100">
                    <div>
                        <span class="phone rounded-3 p-2"><i class="fa-solid fa-phone"></i></span>
                        <span class="envelope rounded-3 p-2"><i class="fa-solid fa-envelope"></i></span>
                    </div>
                    <div>
                        <button onclick='icStar(${i})' class="bg-transparent border-0">
                            ${phoneNumber[i].checkFavorite ? '<i class="text-warning fa-solid fa-star"></i>':'<i class="text-secondary fa-regular fa-star"></i>'}
                        </button>
                        <button id='heartEmarg' onclick='icHeart(${i})' class="bg-transparent border-0">
                            ${phoneNumber[i].checkEmergency ? '<i class="text-danger fa-solid fa-heart"></i>':'<i class="text-secondary fa-regular fa-heart"></i>'}
                            
                        </button>
                        <button id='update' onclick='opense(${i})' class="bg-transparent border-0">
                            <i class="text-secondary fa-solid fa-pen"></i>
                        </button>
                        <button onclick='delet(${i})' class="bg-transparent border-0">
                            <i class="text-secondary fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
        `
    }
    document.querySelector("#contentCard").innerHTML = blackBox;
    count();
    noNumber()
}
function icStar(i) {
    phoneNumber[i].checkFavorite = !phoneNumber[i].checkFavorite;
    localStorage.setItem("phoneNumber", JSON.stringify(phoneNumber));
    displayfavnum()
    displaynumber()
}
function icHeart(i) {
    phoneNumber[i].checkEmergency = !phoneNumber[i].checkEmergency;
    localStorage.setItem("phoneNumber", JSON.stringify(phoneNumber));
    displayemanum()
    displaynumber()
}

function displayfavnum() {
    favNumber=[]
    let number = ''
    for (let i = 0; i < phoneNumber.length; i++) {
        if(phoneNumber[i].checkFavorite){
            favNumber.push(phoneNumber[i])
        }
    }
    for (let i = 0; i < favNumber.length; i++) {
        number+=`
        <div class="col-sm-6 mb-2 col-xl-12">
            <div class="bg-white rounded-4">
                <div class="d-flex justify-content-between align-items-center gap-2">
                    <div class="d-flex align-items-center gap-2">
                        <div class="litter rounded-3 d-flex justify-content-center align-items-center">
                            <span class="fw-bold text-white">${favNumber[i].fName[0]}</span>
                        </div>
                        <div>
                            <h3 class="h6 fw-bold mb-0 text-secondary">${favNumber[i].fName}</h3>
                            <div >
                                <span class="text-secondary">${favNumber[i].numbers}</span>
                            </div>
                        </div>
                    </div>
                    <div class="phone rounded-3"><i class="fa-solid fa-phone"></i></div>
                </div>
            </div>
        </div>`
        document.getElementById("fav").innerHTML = number;
    }
}

function displayemanum() {
    emaNumber = [];
    let blackBox = '';

    for (let i = 0; i < phoneNumber.length; i++) {
        if (phoneNumber[i].checkEmergency === true) {
            emaNumber.push(phoneNumber[i]);
        }
    }
    for (let i = 0; i < emaNumber.length; i++) {
        blackBox += `<div class="col-sm-6 mb-2 col-xl-12">
                                <div class="bg-white rounded-4">
                                    <div class="d-flex justify-content-between align-items-center gap-2">
                                        <div class="d-flex align-items-center gap-2">
                                            <div class="litter rounded-3 d-flex justify-content-center align-items-center">
                                                <span class="fw-bold text-white">${emaNumber[i].fName[0]}</span>
                                            </div>
                                            <div>
                                                <h3 class="h6 fw-bold mb-0 text-secondary">${emaNumber[i].fName}</h3>
                                                <div >
                                                    <span class="text-secondary">${emaNumber[i].numbers}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div class="phone rounded-3"><i class="fa-solid fa-phone"></i></div>
                                    </div>
                                </div>
                            </div>
        `;
    }
    document.querySelector("#ema").innerHTML = blackBox;
}

function delet(i) {
    phoneNumber.splice(i,1);
    localStorage.setItem("phoneNumber", JSON.stringify(phoneNumber));
    displayemanum()
    displayfavnum()
    displaynumber()
    noNumber()
}
function noNumber(){
    if(phoneNumber.length == 0){
        document.getElementById("NoContFound").classList.remove("d-none")
    }else{
        document.getElementById("NoContFound").classList.add("d-none")
    }
}











document.querySelector("#saveContent").addEventListener("click", function(){
    addNumber();
    closeSection();
})

function closeSection(){
    sectionAdd.classList.replace("d-flex", "d-none")
};
document.querySelector("#close").addEventListener("click", function(){
    closeSection()
});
document.querySelector("#cansel").addEventListener("click", function(){
    closeSection()
});

document.querySelector("#addNumber").addEventListener("click", function(){
    sectionAdd.classList.replace("d-none", "d-flex")
    btnupdate.classList.add("d-none");
    btnsave.classList.remove("d-none");
    reaset()
});

function reaset() {
    fullName.value = '';
    number.value = '';
    email.value = '';
    group.value = '';
    checkFavorite.checked =''; 
    checkEmergency.checked = '';
}
let index = '';
function opense(i){
    index=i
    sectionAdd.classList.replace("d-none", "d-flex")
    fullName.value = phoneNumber[i].fName;
    number.value = phoneNumber[i].numbers;
    email.value = phoneNumber[i].email;
    group.value = phoneNumber[i].group;
    checkFavorite.checked = phoneNumber[i].checkFavorite;
    checkEmergency.checked = phoneNumber[i].checkEmergency;
    btnupdate.classList.remove("d-none");
    btnsave.classList.add("d-none");
}
function update() {
    let listNumber = {
        fName : fullName.value,
        numbers: number.value,
        email : email.value,
        address : address.value,
        group : group.value,
        notes: notes.value,
        checkFavorite: checkFavorite.checked,
        checkEmergency: checkEmergency.checked,
    }
    phoneNumber.splice(index,1,listNumber)
    localStorage.setItem("phoneNumber", JSON.stringify(phoneNumber));
    displayemanum();
    displayfavnum();
    displaynumber()
    closeSection();
}