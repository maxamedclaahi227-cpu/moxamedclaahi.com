// ===== HEADER =====
const header = document.createElement("header");
header.style.background = "blue";
header.style.color = "white";
header.style.padding = "15px";
header.style.fontSize = "22px";
header.style.textAlign = "center";
header.textContent = "My JavaScript Website";
document.body.appendChild(header);

// ===== HAMBURGER =====
const menuBtn = document.createElement("div");
menuBtn.textContent = "☰";
menuBtn.style.position = "fixed";
menuBtn.style.left = "15px";
menuBtn.style.top = "15px";
menuBtn.style.fontSize = "26px";
menuBtn.style.cursor = "pointer";
menuBtn.style.color = "black";
menuBtn.style.zIndex = "2000";
header.appendChild(menuBtn);

// ===== DESKTOP NAV =====
const desktopNav = document.createElement("nav");
desktopNav.style.display = "flex";
desktopNav.style.justifyContent = "center";
desktopNav.style.gap = "30px";
desktopNav.style.margin = "15px 0";
desktopNav.style.fontWeight = "bold";
document.body.appendChild(desktopNav);

// ===== SIDE NAV =====
const sideNav = document.createElement("div");
sideNav.style.position = "fixed";
sideNav.style.top = "60px";
sideNav.style.left = "-180px";
sideNav.style.width = "180px";
sideNav.style.background = "white";
sideNav.style.border = "1px solid #ddd";
sideNav.style.boxShadow = "2px 2px 6px rgba(0,0,0,0.2)";
sideNav.style.display = "flex";
sideNav.style.flexDirection = "column";
sideNav.style.transition = "0.3s";
sideNav.style.zIndex = "1000";
document.body.appendChild(sideNav);

// ===== MAIN =====
const main = document.createElement("main");
main.style.padding = "20px";
main.id = "main";
document.body.appendChild(main);


const style = document.createElement("style");
style.innerHTML = `
/* Animation */
@keyframes fadeSlide {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}
@keyframes fadeSlideUp {
  0% { opacity: 0; transform: translateY(30px); }
  100% { opacity: 1; transform: translateY(0); }
}

/* HOME BOX */
.home-box {
  animation: fadeSlideUp 0.8s ease forwards;
  max-width: 600px;
  margin: 20px auto;
  padding: 20px;
  background: linear-gradient(to right, #f0f8ff, #ffffff);
  border-radius: 8px;
  box-shadow: 2px 4px 12px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', sans-serif;
  line-height: 1.7;
  color: #003366;
  text-align: center;
}

/* ABOUT BOX */
.about-box {
  animation: fadeSlide 0.8s ease forwards;
  max-width:600px;
  margin:20px auto;
  border:1px solid #ddd;
  padding:20px;
  line-height:1.7;
  background:#f9f9f9;
  border-radius:8px;
}

/* SERVICE CARDS */
.service-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 15px;
  margin: 15px auto;
  width: 95%;
  max-width: 700px;
  background: linear-gradient(145deg, #f0f8ff, #ffffff);
  box-shadow: 2px 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}
.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 2px 8px 20px rgba(0,0,0,0.2);
}
.service-card pre {
  background: #f4f4f4;
  padding: 10px;
  overflow-x: auto;
  border-radius: 5px;
  font-family: monospace;
  font-size: 14px;
  color: #333;
}
.service-card button {
  cursor: pointer;
  padding: 6px 12px;
  margin-top: 8px;
  border: none;
  border-radius: 5px;
  background-color: #007BFF;
  color: white;
  font-weight: bold;
  transition: background 0.3s, transform 0.2s;
}
.service-card button:hover {
  background-color: #0056b3;
  transform: scale(1.05);
}
.service-card .output-box {
  margin-top: 10px;
  padding: 10px;
  background-color: #e6ffe6;
  border-radius: 5px;
  font-family: monospace;
  color: #0b6623;
  white-space: pre-wrap;
}

/* PAGE TITLE */
#main h2 {
  text-align: center;
  color: #1882ecff;
  font-family: 'Segoe UI', sans-serif;
  margin-bottom: 20px;
}

/* CONTACT FORM */
#main input, #main textarea {
  padding:8px; border-radius:5px; border:1px solid #ccc; width:100%;
}
#main button[type="submit"] {
  padding:8px 12px; border:none; border-radius:5px; background-color:#007BFF; color:white; cursor:pointer; font-weight:bold;
}
#main button[type="submit"]:hover { background-color:#0056b3; transform:scale(1.05);}
#main .error {color:red;font-size:12px;}
#main .success {color:green;font-size:14px;}

/* NEW HOME DESIGN */
.hero-section {
  text-align: center;
  padding: 60px 20px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
  border-radius: 12px;
  margin: 20px auto;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  position: relative;
  overflow: hidden;
  max-width: 900px; 
}

.hero-title {
  font-size: 3rem;
  margin-bottom: 10px;
  background: linear-gradient(to right, #4facfe 0%, #00f2fe 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: #a4b0be;
  margin-bottom: 40px;
}

.stats-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 40px;
  padding: 0 20px;
}

.stat-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  padding: 25px;
  border-radius: 15px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  color: white;
}

.stat-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 123, 255, 0.2);
  background: rgba(255, 255, 255, 0.1);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: bold;
  color: #4facfe;
  margin-bottom: 5px;
}

.stat-label {
  font-size: 1rem;
  color: #dfe6e9;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.cta-button {
  background: linear-gradient(45deg, #007BFF, #00C6FF);
  border: none;
  padding: 15px 40px;
  color: white;
  font-size: 1.2rem;
  border-radius: 30px;
  margin-top: 50px;
  cursor: pointer;
  box-shadow: 0 5px 15px rgba(13, 84, 160, 0.4);
  transition: transform 0.2s;
}

.cta-button:hover {
  transform: scale(1.05);
}
`;
document.head.appendChild(style);

// ===== CHAPTER 7 DATA (Objects) =====
let chapter7 = [
  { title: "1: Object Literal", code: `const student = { name: "Ali", age: 20, grade: "A" }; console.log(student.name); student;` },
  { title: "2: Adding & Modifying Properties", code: `const student = { name: "Ali", age: 20, grade: "A" }; student.phone = "0612345678"; student["nationality"] = "Somali"; student.age = 21; student;` },
  { title: "3: Method inside Object", code: `const car = { brand: "Toyota", year: 2022, info: function () { return this.brand + " " + this.year; } }; car.info();` },
  { title: "4: Constructor Function", code: `function Student(name, age) { this.name = name; this.age = age; } const s1 = new Student("Amina", 19); const s2 = new Student("Hodan", 21); [s1, s2];` },
  { title: "5: ES6 Class", code: `class Car { constructor(brand, year) { this.brand = brand; this.year = year; } } const car1 = new Car("BMW", 2023); car1;` },
  { title: "6: Accessing Object Properties", code: `const obj = { name: "Test", value: 100 }; [obj.name, obj["value"], obj.age || "undefined"];` },
  { title: "7: Object Methods", code: `const person = { firstName: "Ahmed", lastName: "Hassan", fullName: function() { return this.firstName + " " + this.lastName; } }; person.fullName();` },
  { title: "8: Object with Array", code: `const student = { name: "Fatima", grades: [85, 90, 78, 92], average: function() { let sum = this.grades.reduce((a,b) => a+b, 0); return sum / this.grades.length; } }; student.average();` },
  { title: "9: Nested Objects", code: `const person = { name: "Omar", address: { city: "Mogadishu", country: "Somalia" }, contact: { phone: "0612345678", email: "omar@example.com" } }; person.address.city;` },
  { title: "10: Object Destructuring", code: `const student = { name: "Khadija", age: 22, major: "CS" }; const { name, age } = student; [name, age];` }
];

// ===== CHAPTER 8 DATA (DOM Operations) =====
let chapter8 = [
  { title: "1: Get Element By ID", code: `// Creating element to ensure it exists\nif(!document.getElementById('title')) { const t = document.createElement('h1'); t.id = 'title'; t.textContent = 'Hello DOM'; document.body.prepend(t); }\n\nconst title = document.getElementById("title");\ntitle.style.color = "white";\ntitle.style.backgroundColor = "blue";\n"Title Updated";` },
  { title: "2: Get Elements By Class Name", code: `// Creating boxes\nconst container = document.createElement('div'); \nfor(let k=0; k<3; k++) { const b = document.createElement('div'); b.className = 'box'; b.textContent = 'Box '+(k+1); b.style.margin='5px'; container.appendChild(b); } \ndocument.body.appendChild(container);\n\nconst boxes = document.getElementsByClassName("box");\nfor (let i = 0; i < boxes.length; i++) { boxes[i].style.border = "2px solid red"; }\n"Boxes Bordered";` },
  { title: "3: Get Elements By Tag Name", code: `// Creating paragraphs\nconst pContainer = document.createElement('div');\nfor(let k=0; k<3; k++) { const p = document.createElement('p'); p.textContent = 'Paragraph '+(k+1); pContainer.appendChild(p); }\ndocument.body.appendChild(pContainer);\n\nconst paragraphs = document.getElementsByTagName("p");\nfor (let i = 0; i < paragraphs.length; i++) { paragraphs[i].style.fontSize = "18px"; }\n"Paragraphs Resized";` },
  { title: "4: Query Selector", code: `// Ensure a box exists\nif(!document.querySelector('.box')) { const b = document.createElement('div'); b.className = 'box'; b.textContent = 'First Box'; document.body.appendChild(b); }\n\nconst firstBox = document.querySelector(".box");\nfirstBox.style.backgroundColor = "yellow";\n"First Box Highlighted";` },
  { title: "5: Query Selector All", code: `// Ensure boxes exist\nif(document.querySelectorAll('.box').length === 0) { const b = document.createElement('div'); b.className = 'box'; b.textContent = 'Box A'; document.body.appendChild(b); }\n\nconst allBoxes = document.querySelectorAll(".box");\nallBoxes.forEach(box => { box.style.padding = "10px"; });\n"Padding Added to All Boxes";` },
  { title: "6: Modify Text Content", code: `// Create message element\nlet msg = document.getElementById('message');\nif(!msg) { msg = document.createElement('div'); msg.id = 'message'; document.body.appendChild(msg); }\n\nconst message = document.getElementById("message");\nmessage.textContent = "JavaScript DOM waa fudud!";\n"Message Updated";` },
  { title: "7: Modify Inner HTML", code: `// Create content element\nlet cont = document.getElementById('content');\nif(!cont) { cont = document.createElement('div'); cont.id = 'content'; document.body.appendChild(cont); }\n\nconst content = document.getElementById("content");\ncontent.innerHTML = "<strong>HTML cusub ayaa la geliyey</strong>";\n"Inner HTML Changed";` },
  { title: "8: Set Attribute", code: `// Create link\nlet lnk = document.getElementById('myLink');\nif(!lnk) { lnk = document.createElement('a'); lnk.id = 'myLink'; lnk.textContent = 'Google'; document.body.appendChild(lnk); }\n\nconst link = document.getElementById("myLink");\nlink.setAttribute("href", "https://google.com");\nlink.setAttribute("target", "_blank");\n"Link Attribute Set";` },
  { title: "9: Create & Append Element", code: `const newPara = document.createElement("p");\nnewPara.textContent = "Paragraph cusub ayaan ahay";\ndocument.body.appendChild(newPara);\n"New Paragraph Appended";` },
  { title: "10: Remove Element", code: `// Create element to remove\nconst rm = document.createElement('div'); rm.id = 'remove'; rm.textContent = 'I will be removed'; document.body.appendChild(rm);\n// Now remove it\nconst removeMe = document.getElementById("remove");\nif(removeMe) { removeMe.remove(); }\n"Element Removed";` }
];

// ===== CHAPTER 9 DATA (Event Listeners) =====
let chapter9 = [
  { title: "1: Click Event", code: `const btn = document.createElement("button"); btn.textContent = "Click me"; btn.id = "btn1"; btn.onclick = function() { alert("Button clicked"); }; btn;` },
  { title: "2: Double Click Event", code: `const text = document.createElement("p"); text.textContent = "Double click me"; text.id = "text1"; text.ondblclick = function() { this.style.color = "red"; }; text;` },
  { title: "3: Mouseover Event", code: `const box = document.createElement("div"); box.textContent = "Hover here"; box.id = "box1"; box.style.padding = "20px"; box.style.border = "1px solid #ccc"; box.onmouseover = function() { this.style.background = "yellow"; }; box;` },
  { title: "4: Mouseout Event", code: `const box2 = document.createElement("div"); box2.textContent = "Mouse out"; box2.id = "box2"; box2.style.padding = "20px"; box2.style.border = "1px solid #ccc"; box2.onmouseout = function() { this.style.background = "lightblue"; }; box2;` },
  { title: "5: Keydown Event", code: `const input1 = document.createElement("input"); input1.type = "text"; input1.id = "input1"; input1.placeholder = "Type here"; input1.onkeydown = function() { console.log("Key pressed"); }; input1;` },
  { title: "6: Focus Event", code: `const input2 = document.createElement("input"); input2.type = "text"; input2.id = "input2"; input2.placeholder = "Click to focus"; input2.onfocus = function() { this.style.border = "2px solid green"; }; input2;` },
  { title: "7: Blur Event", code: `const input3 = document.createElement("input"); input3.type = "text"; input3.id = "input3"; input3.placeholder = "Click then leave"; input3.onblur = function() { this.style.border = "2px solid red"; }; input3;` },
  { title: "8: Change Event", code: `const select = document.createElement("select"); select.id = "select1"; const opt1 = document.createElement("option"); opt1.textContent = "A"; const opt2 = document.createElement("option"); opt2.textContent = "B"; select.appendChild(opt1); select.appendChild(opt2); select.onchange = function() { alert(this.value); }; select;` },
  { title: "9: Submit Event", code: `const form = document.createElement("form"); form.id = "form1"; const input = document.createElement("input"); input.type = "text"; const btn = document.createElement("button"); btn.textContent = "Submit"; form.appendChild(input); form.appendChild(btn); form.onsubmit = function(e) { e.preventDefault(); alert("Form submitted"); }; form;` },
  { title: "10: Event Delegation", code: `const ul = document.createElement("ul"); ul.id = "list1"; const li1 = document.createElement("li"); li1.textContent = "One"; const li2 = document.createElement("li"); li2.textContent = "Two"; ul.appendChild(li1); ul.appendChild(li2); ul.onclick = function(e) { if (e.target.tagName === "LI") { alert(e.target.textContent); } }; ul;` }
];


// ===== SERVICE DATA =====
let services = [
  { title: "1: Creating Object", code: `let student1 = new Object(); student1.name = "mohamed"; student1.age = 17; student1.major = "IT"; student1;` },
  { title: "2: Object Literal", code: `let student2 = { name: "Amina", age: 22, major: "Computer Science" }; student2;` },
  { title: "3: Constructor Function + Loop", code: `function Student(name, age, major){ this.name=name; this.age=age; this.major=major;} let students=[]; for(let i=1;i<=10;i++){students.push(new Student("Student"+i,18+i,"Major"+i));} students;` },
  { title: "4: Access Object", code: `let key="major"; [student2.name, student2.major, student2["age"], student2[key]];` },
  { title: "5: Modifying Object", code: `let car={brand:"Toyota",model:"Corolla",year:2018,color:"White"}; car.brand="BMW"; car["year"]=2022; car;` },
  { title: "6: Adding Properties", code: `let Car1={brand:"Toyota",model:"Corolla",year:2018,color:"White"}; Car1.speed="180km/h"; Car1["fuelType"]="Petrol"; Car1;` },
  { title: "7: Methods in Object", code: `let Car={brand:"Toyota",information:function(){ "hello, where is my car "+this.brand; }}; Car.information();` },
  { title: "8: for...in Loop", code: `let car2={brand:"Toyota",model:"Corolla",year:2020,color:"yellow"}; let output=[]; for(let key in car2){ output.push(key+" : "+car2[key]);} output;` },
  { title: "9: Object.entries()", code: `let car3={brand:"Toyota",model:"Corolla",year:2020,color:"green"}; Object.entries(car3);` },
  { title: "10: Object.values()", code: `let car4={brand:"Toyota",model:"Corolla",year:2020,color:"black"}; Object.values(car4);` },
  { title: "11: Object.keys()", code: `let car5={brand:"Toyota",model:"Corolla",year:2020,color:"black"}; Object.keys(car5);` },
  { title: "12: JSON Example", code: `let CarJSON = '{ "brand": "Toyota", "model": "Corolla", "year": 2020, "color": "White"}'; CarJSON;` },
  { title: "13: JSON.parse()", code: `let carJSON='{"brand":"Toyota","model":"Corolla","year":2020,"color":"White"}'; JSON.parse(carJSON);` },
  { title: "14: JSON.stringify()", code: `let carObj={brand:"Toyota",model:"Corolla",year:2020,color:"White"}; JSON.stringify(carObj);` },
  { title: "15: Object.assign()", code: `let obj1={a:1,b:2}; let obj2={c:3,d:4}; Object.assign(obj1,obj2); obj1;` },
  { title: "16: Object.freeze()", code: `let frozen={name:"Test",value:100}; Object.freeze(frozen); frozen.value=200; frozen;` },
  { title: "17: Object.seal()", code: `let sealed={x:10,y:20}; Object.seal(sealed); sealed.x=30; sealed.z=40; sealed;` },
  { title: "18: hasOwnProperty()", code: `let obj={name:"John",age:25}; [obj.hasOwnProperty("name"),obj.hasOwnProperty("city")];` },
  { title: "19: Object.getOwnPropertyNames()", code: `let test={a:1,b:2,c:3}; Object.getOwnPropertyNames(test);` },
  { title: "20: Nested Objects", code: `let person={name:"Ali",address:{city:"Mogadishu",country:"Somalia"}}; person.address.city;` }
];

// ===== showService =====
function showService() {
  let html = `
    <h2>Service</h2>
    <div style="text-align:center; margin:30px 0;">
      <button onclick="showChapters()" style="padding:12px 30px; margin:10px; font-size:18px; cursor:pointer; background-color:#007BFF; color:white; border:none; border-radius:5px; font-weight:bold;">
        Chapters
      </button>
      <button onclick="showAssignments()" style="padding:12px 30px; margin:10px; font-size:18px; cursor:pointer; background-color:#007BFF; color:white; border:none; border-radius:5px; font-weight:bold;">
        Assignments
      </button>
    </div>
  `;
  main.innerHTML = html;
}

// ===== showChapters =====
function showChapters() {
  let html = `<h2>Chapters</h2>`;

  // Chapter 7 Section
  html += `<h3 style="text-align:center; color:#003366; margin-top:20px; background:#e3f2fd; padding:15px; border-radius:8px;">Chapter 7: Objects</h3>`;
  chapter7.forEach((item, index) => {
    html += `
      <div class="service-card">
        <h4>${item.title}</h4>
        <pre>${item.code}</pre>
        <button onclick="runChapter7(${index})">RUN</button>
        <div id="ch7output${index}" class="output-box"></div>
      </div>
    `;
  });

  // Chapter 8 Section
  html += `<h3 style="text-align:center; color:#003366; margin-top:30px; background:#f3e5f5; padding:15px; border-radius:8px;">Chapter 8: DOM Operations</h3>`;
  chapter8.forEach((item, index) => {
    html += `
      <div class="service-card">
        <h4>${item.title}</h4>
        <pre>${item.code}</pre>
        <button onclick="runChapter8(${index})">RUN</button>
        <div id="ch8output${index}" class="output-box"></div>
      </div>
    `;
  });

  // Chapter 9 Section
  html += `<h3 style="text-align:center; color:#003366; margin-top:30px; background:#fff3e0; padding:15px; border-radius:8px;">Chapter 9: Event Listeners</h3>`;
  chapter9.forEach((item, index) => {
    html += `
      <div class="service-card">
        <h4>${item.title}</h4>
        <pre>${item.code}</pre>
        <button onclick="runChapter9(${index})">RUN</button>
        <div id="ch9output${index}" class="output-box"></div>
      </div>
    `;
  });

  main.innerHTML = html;
}

// ===== formatOutput =====
function formatOutput(result) {
  if (result === undefined) return "undefined";
  if (typeof result === "string") return result;
  if (result instanceof HTMLElement) return "&lt;" + result.tagName.toLowerCase() + " id='" + (result.id || "") + "'&gt;...&lt;/" + result.tagName.toLowerCase() + "&gt;";
  try {
    return JSON.stringify(result, null, 2);
  } catch (e) {
    return result.toString();
  }
}

// ===== runChapter7 =====
function runChapter7(index) {
  const outputBox = document.getElementById("ch7output" + index);
  try {
    let result = eval(chapter7[index].code);
    outputBox.innerHTML = "<strong>Output:</strong> " + formatOutput(result);
  } catch (err) {
    outputBox.innerHTML = "<span style='color:red'>" + err + "</span>";
  }
}

// ===== runChapter8 =====
function runChapter8(index) {
  const outputBox = document.getElementById("ch8output" + index);
  try {
    let result = eval(chapter8[index].code);
    outputBox.innerHTML = "<strong>Output:</strong> " + formatOutput(result);
  } catch (err) {
    outputBox.innerHTML = "<span style='color:red'>" + err + "</span>";
  }
}

// ===== runChapter9 =====
function runChapter9(index) {
  const outputBox = document.getElementById("ch9output" + index);
  try {
    let result = eval(chapter9[index].code);
    outputBox.innerHTML = "<strong>Output:</strong> " + formatOutput(result);
  } catch (err) {
    outputBox.innerHTML = "<span style='color:red'>" + err + "</span>";
  }
}

// ===== showAssignments =====
function showAssignments() {
  let html = `<h2>Assignments</h2>`;
  services.forEach((item, index) => {
    html += `
      <div class="service-card">
        <h4>${item.title}</h4>
        <pre>${item.code}</pre>
        <button onclick="runCode(${index})">RUN</button>
        <div id="output${index}" class="output-box"></div>
      </div>
    `;
  });
  main.innerHTML = html;
}

// ===== runCode =====
function runCode(index) {
  const outputBox = document.getElementById("output" + index);
  try {
    let result = eval(services[index].code);
    outputBox.innerHTML = "<strong>Output:</strong> " + formatOutput(result);
  } catch (err) {
    outputBox.innerHTML = "<span style='color:red'>" + err + "</span>";
  }
}

// ===== showHome =====
function showHome() {
  const assignmentsCount = services.length;
  // Approximating chapter examples count
  const chapterExamples = chapter7.length + chapter8.length + chapter9.length;

  main.innerHTML = `
    <div class="hero-section">
      <h1 class="hero-title">JavaScript DOM Master</h1>
      <p class="hero-subtitle">Interactive Portfolio Website</p>
      <p style="color: #7f8fa6; margin-bottom: 30px;">100% Pure JavaScript - No HTML/CSS Files</p>
      
      <div class="stats-container">
        <!-- Examples Card -->
        <div class="stat-card">
          <div class="stat-number">${assignmentsCount}+</div>
          <div class="stat-label">Examples</div>
        </div>
        
        <!-- Chapters Card -->
        <div class="stat-card">
          <div class="stat-number">3</div>
          <div class="stat-label">Chapters</div>
        </div>
        
        <!-- JS Card -->
        <div class="stat-card">
          <div class="stat-number">100%</div>
          <div class="stat-label">JavaScript</div>
        </div>
        
        <!-- Pages Card -->
        <div class="stat-card">
          <div class="stat-number">4</div>
          <div class="stat-label">Pages</div>
        </div>
      </div>

      <!-- Extra Info Cards / Quick Access -->
      <div style="display:flex; gap:20px; justify-content:center; margin-top:40px; flex-wrap:wrap;">
         <div class="stat-card" style="background:rgba(0,123,255,0.1); border-color:#007BFF; cursor:pointer;" onclick="showChapters()">
            <h3 style="margin:0 0 10px 0;">Chapter Examples</h3>
            <p style="font-size:0.9rem; color:#a4b0be; margin:0;">${chapterExamples} Interactive Examples</p>
         </div>
         
         <div class="stat-card" style="background:rgba(0,123,255,0.1); border-color:#007BFF; cursor:pointer;" onclick="showAssignments()">
            <h3 style="margin:0 0 10px 0;">Object Examples</h3>
            <p style="font-size:0.9rem; color:#a4b0be; margin:0;">Advanced JavaScript</p>
         </div>
      </div>

    </div>
  `;
}


function showAbout() {
  main.innerHTML = `
    <h2 style="text-align:center; margin-bottom: 30px; animation:fadeIn 0.6s ease;">ABOUT US</h2>
    
    <div style="
      display: flex;
      justify-content: center;
      align-items: flex-start;
      gap: 30px;
      flex-wrap: wrap;
      max-width: 1000px;
      margin: 0 auto;
    ">
      
      <!-- Profile Box (Left) -->
      <div style="
        flex: 1;
        min-width: 300px;
        background:#ffffff;
        padding:30px;
        border-radius:12px;
        box-shadow:0 8px 20px rgba(0,0,0,0.15);
        animation:fadeIn 0.6s ease;
        line-height:1.8;
        font-family:Arial, sans-serif;
      ">
        <img src="weather.jpeg" alt="My Photo" style="
          width:150px;
          height:150px;
          border-radius:50%;
          display:block;
          margin:0 auto 20px;
          border:3px solid #2196f3;
          object-fit:cover;
        ">
        <h3 style="text-align:center;margin-bottom:20px; color:#333;">Profile</h3>

        <p><strong>ID:</strong> C6240089</p>
        <p><strong>Name:</strong> Mohamed Abdulaahi Mohamed</p>
        <p><strong>University:</strong> Jamhuriya University of Science and Technology</p>
        <p><strong>Class:</strong> CNS242</p>

        <hr style="margin:20px 0; border-color:#eee;">

        <p><strong>Subject:</strong> JavaScript Code</p>
        <p><strong>Teacher:</strong> Jamilla Hassan Mohamett</p>
        <p><strong>Date:</strong> 19 December 2025</p>

        <hr style="margin:20px 0; border-color:#eee;">

        <p><strong>Email:</strong> maxamedclaahi227@gmail.com</p>
        <p><strong>Phone:</strong> 614511198</p>

        <hr style="margin:20px 0; border-color:#eee;">

        <h4 style="text-align:center; color:#333; margin-bottom:15px;">Useful Resources</h4>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <a href="https://www.w3schools.com/js/js_htmldom.asp" target="_blank" style="text-decoration:none; color:#0056b3; background:#e3f2fd; padding:10px; border-radius:5px; text-align:center; font-weight:bold; transition:0.3s;">
             W3Schools DOM
          </a>
          <a href="https://www.frontendmentor.io/challenges" target="_blank" style="text-decoration:none; color:#0056b3; background:#e3f2fd; padding:10px; border-radius:5px; text-align:center; font-weight:bold; transition:0.3s;">
             Frontend Mentor
          </a>
        </div>
      </div>

      <!-- Skills Box (Right) -->
      <div style="
        flex: 1;
        min-width: 300px;
        background:#ffffff;
        padding:30px;
        border-radius:12px;
        box-shadow:0 8px 20px rgba(0,0,0,0.15);
        animation:fadeIn 0.6s ease 0.2s backwards;
        font-family:Arial, sans-serif;
      ">
        <h3 style="color:#333; margin-bottom:25px; font-size: 20px;">Technical Skills</h3>
        
        <div style="display:flex; flex-direction:column; gap:20px;">
          <!-- HTML -->
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:bold; color:#555;">
              <span>HTML</span>
              <span style="color:#007BFF;">95%</span>
            </div>
            <div style="height:10px; background:#e0e0e0; border-radius:10px; overflow:hidden;">
              <div style="height:100%; width:95%; background:#007BFF; border-radius:10px;"></div>
            </div>
          </div>

          <!-- CSS -->
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:bold; color:#555;">
              <span>CSS</span>
              <span style="color:#007BFF;">88%</span>
            </div>
            <div style="height:10px; background:#e0e0e0; border-radius:10px; overflow:hidden;">
              <div style="height:100%; width:88%; background:#6610f2; border-radius:10px;"></div>
            </div>
          </div>

          <!-- JavaScript -->
          <div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-weight:bold; color:#555;">
              <span>JavaScript</span>
              <span style="color:#007BFF;">90%</span>
            </div>
            <div style="height:10px; background:#e0e0e0; border-radius:10px; overflow:hidden;">
              <div style="height:100%; width:90%; background:#28a745; border-radius:10px;"></div>
            </div>
          </div>
        </div>

        </div>
      </div>

    </div>
  `;
}



function showContact() {
  main.innerHTML = `
    <h2 style="text-align:center">Contact Us</h2>
    <div class="about-box">
      <form id="contactForm" style="display:flex; flex-direction:column; gap:10px;">
        <input id="fullName" placeholder="Full Name">
        <span id="nameError" class="error"></span>

        <input id="email" placeholder="Email">
        <span id="emailError" class="error"></span>

        <textarea id="message" placeholder="Your Message"></textarea>
        <span id="msgError" class="error"></span>

        <button type="submit">Submit</button>
        <span id="successMsg" class="success"></span>
      </form>
    </div>
  `;

  const form = document.getElementById("contactForm");
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const message = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const msgError = document.getElementById("msgError");
  const successMsg = document.getElementById("successMsg");

  form.onsubmit = (e) => {
    e.preventDefault();

    nameError.textContent = "";
    emailError.textContent = "";
    msgError.textContent = "";
    successMsg.textContent = "";

    let valid = true;

    if (fullName.value.trim() === "") { nameError.textContent = "Full Name is required."; valid = false; }
    if (email.value.trim() === "") { emailError.textContent = "Email is required."; valid = false; }
    else if (!/\S+@\S+\.\S+/.test(email.value)) { emailError.textContent = "Invalid email format."; valid = false; }
    if (message.value.trim() === "") { msgError.textContent = "Message cannot be empty."; valid = false; }

    if (valid) {
      successMsg.textContent = "Message sent successfully!";
      fullName.value = "";
      email.value = "";
      message.value = "";
    }
  };
}

// ===== NAV ITEMS =====
const navItems = [
  { name: "HOME", action: showHome },
  { name: "SERVICE", action: showService },
  { name: "ABOUT US", action: showAbout },
  { name: "CONTACT", action: showContact }
];

// ===== DESKTOP NAV =====
navItems.forEach(item => {
  const link = document.createElement("a");
  link.textContent = item.name;
  link.href = "#";
  link.style.textDecoration = "none";
  link.style.color = "black";
  link.onclick = e => { e.preventDefault(); item.action(); };
  desktopNav.appendChild(link);
});

// ===== SIDE NAV =====
navItems.forEach(item => {
  const link = document.createElement("a");
  link.textContent = item.name;
  link.href = "#";
  link.style.padding = "10px";
  link.style.textDecoration = "none";
  link.style.color = "black";
  link.onclick = e => { e.preventDefault(); item.action(); sideNav.style.left = "-180px"; };
  sideNav.appendChild(link);
});

// ===== TOGGLE MENU =====
menuBtn.onclick = () => { sideNav.style.left = sideNav.style.left === "0px" ? "-180px" : "0px"; };

// ===== DEFAULT PAGE =====
showHome();
