// // For Referal  
// const countryFullName = `https://restcountries.com/v3.1/name/pakistan`;
// Important API hai Future Use.
// const API  = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/inr.json `;

// API To Get Countries Full Names.
const countryFullName =  `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json`;



const amountInput = document.querySelector('#amount');
const fromCurr = document.querySelector('.fromCurr');
const toCurr = document.querySelector('.toCurr');
const convertBtn = document.querySelector('#btn');
const flagAndOptions = document.querySelectorAll('.flag-and-options');
const displayableData = document.querySelector('.display-resluts');

// Top Part
const searchCountry = document.querySelector('.search-btn');
const firstCopyBox = document.querySelector('.first');
const secondCopyBox = document.querySelector('.second');
const searchBar = document.querySelector('#search');



// Variables & Constants
let selectFrom = "";
let toSelect = "";
let defaultCountry = true;
let Show_Name_On_Search = true;





// Search Full country Name
const getCountryName =  async () => {
    const response = await fetch(countryFullName);
    const data = await response.json();
    
    // Iterate Through All Countries 
    for (let eachCountry in data){
        
        // Select Searched Value
        if (searchBar.value.toLowerCase() === eachCountry){
            //  insert into first Box
            if (Show_Name_On_Search) {
                firstCopyBox.innerHTML = `<p>${data[eachCountry]}</p>
                <i class="fa-regular fa-clone"></i>`;
                Show_Name_On_Search = false;
                //  insert into second Box
            } else {
                secondCopyBox.innerHTML = `<p>${data[eachCountry]}</p>
                <i class="fa-regular fa-clone"></i>`;
                Show_Name_On_Search = true;
            }
        }
    }
}




searchCountry.addEventListener('click', () => {
    // console.log(searchBar.value);
    if (searchBar.value === ""){
        alert("Please Enter Currency Name");
        return;
    } else {
        getCountryName();
    }
});




// Prevent from reload the page.
document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
});


// Add Countries dynamically.
const addCountries = () => {
    flagAndOptions.forEach(el => {
        const select = document.createElement('select');
        select.classList.add('currency-name');
        for (let country in countryList) {
            const option = document.createElement('option');
            option.innerHTML = `${country}`;
            option.value = `${country}`;
            byDefaultSelected(country, option);
            select.appendChild(option);
        }
        el.appendChild(select);
    });

}

addCountries();



// By Default selecttion from user. 

function byDefaultSelected(country, option){
    // Select From Country By Default 
    if (country == 'USD'){
        if (defaultCountry){
            option.selected = true;
            defaultCountry = false;
        }
    }
    // Select There flags
    if (selectFrom === "") {
        selectFrom = 'usd';
        fromCurr.firstElementChild.src = `https://flagsapi.com/${countryList[selectFrom.toUpperCase()]}/shiny/32.png`;
    }
    
    // Select to Country By Default 
    if (country == 'PKR'){
        option.selected = true;

    }
    // Select There flags
    if (toSelect === "") {
        toSelect = 'pkr';
        toCurr.firstElementChild.src = `https://flagsapi.com/${countryList[toSelect.toUpperCase()]}/shiny/32.png`;
    }
}




// Add Flags On Selections
fromCurr.addEventListener('click', (e) => {
    let select = e.target.value;
    selectFrom = select.toLowerCase();

    e.target.parentElement.children[0].src = `https://flagsapi.com/${countryList[e.target.value]}/shiny/32.png`;
});

toCurr.addEventListener('click', (e) => {
    let select = e.target.value;

    toSelect = select.toLowerCase();

    e.target.parentElement.children[0].src = `https://flagsapi.com/${countryList[e.target.value]}/shiny/32.png`;
});



// Call API To get Vaules.
const calculateAmount = async () => {
    const API = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${selectFrom}.json`;

    const response = await fetch(API);
    const data = await response.json();

    if (amountInput.value === ""){
        amountInput.value = 1;
    }
    displayableData.innerHTML = `${amountInput.value} ${selectFrom.toUpperCase()} = ${amountInput.value * (data[`${selectFrom}`][toSelect]).toFixed(2)} ${[toSelect.toUpperCase()]}`;

}



convertBtn.addEventListener('click', () => {
    calculateAmount();
});


