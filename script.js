let selectedSeats = [];
let price = 0;

const districts = ["Dhaka","Khulna","Rajshahi","Sylhet","Chittagong","Cox's Bazar"];

const busList = ["Hanif","ENA","GreenLine","Shohag","Shymoli","Desh Travels"];

const trainList = {
  "Khulna": ["Sundarban Express"],
  "Rajshahi": ["Kapotakkho Express"],
  "Sylhet": ["Sylhet Express"],
  "Cox's Bazar": ["Cox Bazar Express"],
  "Chittagong": ["Subarna Express"],
  "Dhaka": ["Padma Express"]
};

/* PAGE CONTROL */
function showPage(id){
  document.querySelectorAll(".page").forEach(p=>p.style.display="none");
  document.getElementById(id).style.display="block";
}

window.onload = function(){
  let user = localStorage.getItem("currentUser");
  showPage(user ? "homePage" : "loginPage");

  districts.forEach(d=>{
    busFrom.innerHTML += `<option>${d}</option>`;
    busTo.innerHTML += `<option>${d}</option>`;
    trainFrom.innerHTML += `<option>${d}</option>`;
    trainTo.innerHTML += `<option>${d}</option>`;
    flightFrom.innerHTML += `<option>${d}</option>`;
    flightTo.innerHTML += `<option>${d}</option>`;
  });

  busList.forEach(b=>{
    busName.innerHTML += `<option>${b}</option>`;
  });
};

/* LOGIN */
function login(){
  let user = userInput.value;
  let pass = password.value;

  if(!user || !pass) return alert("Enter data");

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let found = users.find(u=>u.user===user && u.pass===pass);

  if(!found){
    users.push({user,pass});
    localStorage.setItem("users", JSON.stringify(users));
  }

  localStorage.setItem("currentUser", user);
  showPage("homePage");
}

/* NAV */
function showSection(type){
  showPage(type+"Section");
}

/* BUS */
function generateBusSeats(){
  selectedSeats=[];
  let div = document.getElementById("busSeats");
  div.innerHTML="";

  let rows=["A","B","C","D","E","F","G","H","I","J"];

  rows.forEach(r=>{
    for(let i=1;i<=4;i++){
      let seat=r+i;
      div.innerHTML += `<div class="seat" onclick="toggle(this,'${seat}')">${seat}</div>`;
    }
  });

  div.innerHTML += `<br><button onclick="goPayment()">Confirm</button>`;
  price = parseInt(busClass.value);
}

/* TRAIN */
function loadTrainNames(){
  let dest = trainTo.value;
  trainName.innerHTML = "";

  if(trainList[dest]){
    trainList[dest].forEach(t=>{
      trainName.innerHTML += `<option>${t}</option>`;
    });
  }
}

function generateTrainSeats(){
  selectedSeats=[];
  let div = document.getElementById("trainSeats");
  div.innerHTML="";

  for(let i=1;i<=30;i++){
    ["a","b","c","d"].forEach(l=>{
      let seat=i+l;
      div.innerHTML += `<div class="seat train" onclick="toggle(this,'${seat}')">${seat}</div>`;
    });
  }

  div.innerHTML += `<br><button onclick="goPayment()">Confirm</button>`;
  price = parseInt(trainClass.value);
}

/* SELECT */
function toggle(el,seat){
  el.classList.toggle("selected");

  if(selectedSeats.includes(seat)){
    selectedSeats = selectedSeats.filter(s=>s!==seat);
  } else {
    selectedSeats.push(seat);
  }
}

/* FLIGHT */
function confirmFlight(){
  let p = parseInt(passengers.value);

  if(!p || p<1 || p>4){
    alert("Max 4 passengers");
    return;
  }

  selectedSeats = ["Flight x"+p];
  price = 6000 * p;

  goPayment();
}

/* PAYMENT */
function goPayment(){
  if(selectedSeats.length===0) return alert("Select seat");
  showPage("paymentPage");
}

function processPayment(){
  if(!paymentNumber.value) return alert("Enter number");
  showPage("finalPage");
}

/* RECEIPT */
function generateReceipt(){
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;

  let total = price * selectedSeats.length || price;
  let time = new Date().toLocaleTimeString();

  let ticket = {
    user: localStorage.getItem("currentUser"),
    name, phone,
    seats: selectedSeats,
    price: total,
    time,
    date: new Date().toLocaleString()
  };

  let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
  tickets.push(ticket);
  localStorage.setItem("tickets", JSON.stringify(tickets));

  receipt.innerHTML = `
    Name: ${name}<br>
    Phone: ${phone}<br>
    Seats: ${selectedSeats}<br>
    Total: ${total} tk<br>
    Departure Time: ${time}<br>
    Date: ${ticket.date}
  `;

  showPage("receiptPage");
}

/* HISTORY */
function loadHistory(){
  let user = localStorage.getItem("currentUser");
  let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

  let html="";
  tickets.filter(t=>t.user===user).forEach(t=>{
    html += `<div>${t.name} | ${t.seats} | ${t.price} tk | ${t.time}</div>`;
  });

  history.innerHTML = html;
  showPage("historyPage");
}