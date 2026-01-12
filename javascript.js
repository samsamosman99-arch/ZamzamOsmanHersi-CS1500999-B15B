// 1. BODY & LAYOUT STYLING
document.body.style.cssText = "margin:0; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; display:flex; background:#f4f7f9; min-height:100vh; color:#333;";

// Sidebar Container
const sidebar = document.createElement("div");
sidebar.style.cssText = "width:260px; background:#001529; color:white; display:flex; flex-direction:column; padding:25px 15px; position:fixed; height:100vh; box-shadow: 2px 0 5px rgba(0,0,0,0.1); z-index:100;";
sidebar.innerHTML = `
    <h2 style='text-align:center; color:#1890ff; margin-bottom:30px; letter-spacing:1px;'>JS DASHBOARD</h2>
    <div style="font-size:12px; color:#666; margin-bottom:10px; padding-left:15px;">MAIN NAVIGATION</div>
`;

// Navigation Menu
const menuItems = ["Home", "About", "Chapters", "Contact"];
menuItems.forEach(item => {
    const btn = document.createElement("button");
    btn.textContent = item;
    btn.style.cssText = "background:transparent; color:#a6adb4; border:none; padding:12px 20px; text-align:left; cursor:pointer; font-size:15px; border-radius:4px; transition:0.3s; margin:4px 0; display:flex; align-items:center; width:100%;";
    btn.onmouseover = () => { btn.style.background = "#1890ff"; btn.style.color = "white"; };
    btn.onmouseout = () => { btn.style.background = "transparent"; btn.style.color = "#a6adb4"; };
    btn.onclick = () => loadPage(item);
    sidebar.appendChild(btn);
});
document.body.appendChild(sidebar);

// Main Content Area
const mainContent = document.createElement("div");
mainContent.id = "mainContent";
mainContent.style.cssText = "margin-left:260px; padding:40px; width:calc(100% - 260px); box-sizing:border-box;";
document.body.appendChild(mainContent);

// 2. NAVIGATION LOGIC
function loadPage(page) {
    mainContent.innerHTML = "";
    window.scrollTo(0, 0);
    if (page === "Home") showHome();
    else if (page === "About") showAbout();
    else if (page === "Chapters") showChapters();
    else if (page === "Contact") showContact();
}

// 3. HOME PAGE
function showHome() {
    mainContent.innerHTML = `
        <div style="background:white; padding:40px; border-radius:12px; box-shadow:0 2px 10px rgba(0,0,0,0.05);">
            <h1 style="color:#001529; margin-top:0;">Welcome to the JavaScript Project</h1>
            <p style="font-size:18px; color:#555; line-height:1.6;">This project demonstrates chapters 7, 8, and 9 of the JavaScript course.</p>
            <div style="margin-top:20px; display:flex; gap:15px;">
                <div style="background:#e6f7ff; padding:15px; border-radius:8px; flex:1; border-left:4px solid #1890ff;">
                    <h4 style="margin:0; color:#1890ff;">Ch 7</h4><p style="margin:5px 0 0; font-size:13px;">Objects & JSON</p>
                </div>
                <div style="background:#f6ffed; padding:15px; border-radius:8px; flex:1; border-left:4px solid #52c41a;">
                    <h4 style="margin:0; color:#52c41a;">Ch 8</h4><p style="margin:5px 0 0; font-size:13px;">DOM Manipulation</p>
                </div>
                <div style="background:#fff7e6; padding:15px; border-radius:8px; flex:1; border-left:4px solid #fa8c16;">
                    <h4 style="margin:0; color:#fa8c16;">Ch 9</h4><p style="margin:5px 0 0; font-size:13px;">JS Events</p>
                </div>
            </div>
        </div>
    `;
}

// 4. ABOUT PAGE
function showAbout() {
    mainContent.innerHTML = `
        <div style="background:white; padding:40px; border-radius:12px; border-top: 6px solid #1890ff; box-shadow:0 2px 10px rgba(0,0,0,0.05);">
            <h2 style="color:#001529;">Student Profile</h2>
            <hr style="border:0; border-top:1px solid #eee; margin:20px 0;">
            <p style="font-size:16px;"><b>Name:</b> Zamzam Osmaan Hersi</p>
            <p style="font-size:16px;"><b>Student ID:</b> CS1500999</p>
            <p style="font-size:16px;"><b>Skills:</b> Beauty Salon Professional, Web Developer, Office management </p>
            <p style="font-size:16px;"><b>Class:</b> B15 - Computer Science & IT</p>
            <p style="font-size:16px;"><b>University:</b> Jazeera University</p>
            <img src="sssss.jpeg" style="width:160px; height:210px; border-radius:30px; margin-top:15px;" alt="Student Photo"> <br>
           <a href="https://demo.templatesjungle.com/worldcourse"> worldcourse</a><br>
           <a href="https://demo.templatesjungle.com/shoplite/index.html">shoplite</a>
        </div>
    `;
}

// 5. CHAPTERS PAGE
function showChapters() {
    mainContent.innerHTML = `<h2 style="color:#001529; margin-bottom:30px;">Lessons and Examples Section</h2>`;

    // CHAPTER 7
    const ch7Section = document.createElement("div");
    ch7Section.innerHTML = `<h3 style='color:#1890ff; border-bottom:2px solid #e6f7ff; padding-bottom:10px;'>Chapter 7: Objects & JSON (16 Examples)</h3>`;
    const grid7 = document.createElement("div");
    grid7.style.cssText = "display:grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap:20px; margin:20px 0;";

    const ch7Actions = [
        { t: "1. Literal Object", f: () => JSON.stringify({ name: "Zamzam" }) },
        { t: "2. Access Dot", f: () => ({ brand: "Toyota" }).brand },
        { t: "3. Access Brackets", f: () => ({ brand: "Ford" })['brand'] },
        { t: "4. Adding Prop", f: () => { let u = { n: "Ali" }; u.age = 25; return JSON.stringify(u); } },
        { t: "5. Modifying", f: () => { let u = { n: "Ali" }; u.n = "Ahmed"; return u.n; } },
        { t: "6. Deleting", f: () => { let u = { n: "A", age: 20 }; delete u.age; return JSON.stringify(u); } },
        { t: "7. Constructor", f: () => { function P(n) { this.name = n; } return new P("Osman").name; } },
        { t: "8. This Keyword", f: () => ({ n: "Zam", h: function() { return "Hi " + this.n } }).h() },
        { t: "9. Methods", f: () => "Sum: " + ({ add: (a, b) => a + b }).add(5, 5) },
        { t: "10. for...in", f: () => { let s = ""; let o = { a: 1, b: 2 }; for (let k in o) s += k + ":" + o[k] + " "; return s; } },
        { t: "11. Keys", f: () => Object.keys({ a: 1, b: 2 }) },
        { t: "12. Values", f: () => Object.values({ a: 1, b: 2 }) },
        { t: "13. Entries", f: () => JSON.stringify(Object.entries({ id: 1 })) },
        { t: "14. Nested", f: () => ({ i: { c: "Mog" } }).i.c },
        { t: "15. Stringify", f: () => JSON.stringify({ id: 101 }) },
        { t: "16. Parse", f: () => JSON.parse('{"n":"Test"}').n }
    ];

    ch7Actions.forEach((item, i) => {
        const box = document.createElement("div");
        box.style.cssText = "background:white; padding:20px; border-radius:10px; border:1px solid #e8e8e8;";
        box.innerHTML = `<strong style="color:#001529;">${item.t}</strong><div id="res7_${i}" style="background:#f9f9f9; padding:8px; margin:10px 0; font-size:12px; border-radius:4px;">Result...</div>
                         <button style="background:#1890ff; color:white; border:none; padding:8px; border-radius:4px; width:100%; cursor:pointer;" onclick="run7(${i})">Run</button>`;
        grid7.appendChild(box);
    });
    window.run7 = (i) => { document.getElementById(`res7_${i}`).innerText = ch7Actions[i].f(); };
    mainContent.appendChild(ch7Section);
    mainContent.appendChild(grid7);

    // CHAPTER 8 (25 EXAMPLES) 
    const ch8Section = document.createElement("div");
    ch8Section.style.cssText = "margin-top:50px; background:white; padding:30px; border-radius:12px; box-shadow:0 2px 10px rgba(0,0,0,0.05);";
    ch8Section.innerHTML = `<h3 style="color:#52c41a; border-bottom:2px solid #f6ffed; padding-bottom:10px;">Chapter 8: DOM Manipulation (25 Examples)</h3>`;
    const grid8 = document.createElement("div");
    grid8.style.cssText = "display:grid; grid-template-columns: repeat(auto-fill, minmax(230px, 1fr)); gap:20px; margin:20px 0;";

    const ch8Examples = [
        { t: "1. Change Text", html: "<p id='d1'>Hello</p>", f: "run8_1()" },
        { t: "2. Find Element", html: "<p id='d2'>Find Me</p>", f: "run8_2()" },
        { t: "3. Create Item", html: "<div id='d3'>List:</div>", f: "run8_3()" },
        { t: "4. Remove Element", html: "<p id='d4'>Delete Me</p>", f: "run8_4()" },
        { t: "5. Change Color", html: "<div id='d5' style='width:20px;height:20px;background:gray;'></div>", f: "run8_5()" },
        { t: "6. InnerHTML", html: "<div id='d6'>...</div>", f: "run8_6()" },
        { t: "7. Toggle Display", html: "<p id='d7'>Visible</p>", f: "run8_7()" },
        { t: "8. Set Attribute", html: "<input id='d8' type='text'>", f: "run8_8()" },
        { t: "9. Parent Node", html: "<div><span id='d9'>Child</span></div>", f: "run8_9()" },
        { t: "10. Text vs Inner", html: "<p>Check Alert</p>", f: "run8_10()" },
        { t: "11. Create H4", html: "<div id='d11'></div>", f: "run8_11()" },
        { t: "12. Hide Visiblity", html: "<div id='d12' style='background:orange;'>Box</div>", f: "run8_12()" },
        { t: "13. Font Size", html: "<p id='d13'>Zoom</p>", f: "run8_13()" },
        { t: "14. Add Border", html: "<div id='d14'>Border</div>", f: "run8_14()" },
        { t: "15. Count Children", html: "<p>Check Alert</p>", f: "run8_15()" },
        { t: "16. Clone Node", html: "<div id='d16'>★</div>", f: "run8_16()" },
        { t: "17. Replace Element", html: "<p id='d17'>Old</p>", f: "run8_17()" },
        { t: "18. Append Text", html: "<p id='d18'>Text:</p>", f: "run8_18()" },
        { t: "19. Scroll Top", html: "<p>Go Top</p>", f: "run8_19()" },
        { t: "20. Visibility Alert", html: "<p>Check Status</p>", f: "run8_20()" },
        { t: "21. Set Class", html: "<p id='d21'>Styling</p>", f: "run8_21()" },
        { t: "22. Add Comment", html: "<p>Look at Code</p>", f: "run8_22()" },
        { t: "23. Node Type", html: "<p id='d23'>Type Check</p>", f: "run8_23()" },
        { t: "24. Background", html: "<div id='d24' style='height:15px;border:1px solid'></div>", f: "run8_24()" },
        { t: "25. Remove Attribute", html: "<input id='d25' disabled value='Blocked'>", f: "run8_25()" }
    ];

    ch8Examples.forEach(ex => {
        const box = document.createElement("div");
        box.style.cssText = "background:#f0f5ff; padding:15px; border-radius:8px; border:1px solid #e8e8e8; display:flex; flex-direction:column; gap:5px;";
        box.innerHTML = `<strong style="font-size:13px;">${ex.t}</strong><div style="min-height:30px; font-size:11px;">${ex.html}</div>
                         <button style="background:#52c41a; color:white; border:none; padding:5px; border-radius:4px; cursor:pointer;" onclick="${ex.f}">Run</button>`;
        grid8.appendChild(box);
    });
    mainContent.appendChild(ch8Section);
    mainContent.appendChild(grid8);

    // CHAPTER 9 
    const ch9Section = document.createElement("div");
    ch9Section.style.cssText = "margin-top:50px; background:white; padding:30px; border-radius:12px; border:1px dashed #fa8c16;";
    ch9Section.innerHTML = `
        <h3 style="color:#fa8c16; border-bottom:2px solid #fff7e6; padding-bottom:10px;">Chapter 9: JavaScript Events</h3>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:20px;">
            <div style="background:#fff7e6; padding:15px; border-radius:8px;">
                <h4>1. UI Events</h4>
                <div id="hoverBox" style="padding:20px; border:2px dashed #fa8c16; text-align:center; cursor:pointer;">HOVER / CLICK ME</div>
            </div>
            <div style="background:#f0f5ff; padding:15px; border-radius:8px;">
                <h4>2. Focus Events</h4>
                <input type="text" id="focusInput" placeholder="Click here..." style="width:100%; padding:8px;">
                <p id="focusMsg" style="font-size:12px; color:blue;"></p>
            </div>
            <div style="background:#f6ffed; padding:15px; border-radius:8px;">
                <h4>3. Form Events</h4>
                <input type="text" id="formInput" placeholder="Type something..." style="width:100%; padding:8px;">
                <p id="formMsg" style="font-size:12px; color:green;"></p>
            </div>
            <div style="background:#f9f9f9; padding:15px; border-radius:8px; grid-column: 1/-1;">
                <h4>4. Event Delegation</h4>
                <div id="parentContainer" style="display:flex; gap:10px; background:white; padding:10px;">
                    <button class="delegated-btn">Button 1</button>
                    <button class="delegated-btn">Button 2</button>
                </div>
            </div>
        </div>
        <div id="log9" style="margin-top:20px; background:#333; color:#52c41a; padding:15px; font-family:monospace; border-radius:5px;">System Log: Waiting...</div>
    `;
    mainContent.appendChild(ch9Section);

    initCh8Functions();
    initCh9Events();
}

// Logic Chapter 8
function initCh8Functions() {
    window.run8_1 = () => document.getElementById('d1').innerText = "Updated!";
    window.run8_2 = () => alert("Found: " + document.getElementById('d2').innerText);
    window.run8_3 = () => { let d = document.createElement('div'); d.innerText = "• New Item"; document.getElementById('d3').appendChild(d); };
    window.run8_4 = () => { let e = document.getElementById('d4'); if (e) e.remove(); };
    window.run8_5 = () => document.getElementById('d5').style.background = "blue";
    window.run8_6 = () => document.getElementById('d6').innerHTML = "<b>Success!</b>";
    window.run8_7 = () => { let e = document.getElementById('d7'); e.style.display = (e.style.display === 'none' ? 'block' : 'none'); };
    window.run8_8 = () => document.getElementById('d8').setAttribute('placeholder', 'New...');
    window.run8_9 = () => alert("Parent: " + document.getElementById('d9').parentElement.nodeName);
    window.run8_10 = () => alert("TextContent shows text, InnerHTML shows tags.");
    window.run8_11 = () => { let h = document.createElement('h4'); h.innerText = "H4 Created"; document.getElementById('d11').appendChild(h); };
    window.run8_12 = () => document.getElementById('d12').style.visibility = 'hidden';
    window.run8_13 = () => document.getElementById('d13').style.fontSize = '24px';
    window.run8_14 = () => document.getElementById('d14').style.border = '2px solid red';
    window.run8_15 = () => alert("Children in Body: " + document.body.childNodes.length);
    window.run8_16 = () => { let c = document.getElementById('d16').cloneNode(true); document.getElementById('d16').after(c); };
    window.run8_17 = () => { let n = document.createElement('b'); n.innerText = "New"; document.getElementById('d17').replaceWith(n); };
    window.run8_18 = () => document.getElementById('d18').append(" Added Text");
    window.run8_19 = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    window.run8_20 = () => alert("Visibility test complete.");
    window.run8_21 = () => { document.getElementById('d21').className = "new-style"; alert("Class Set!"); };
    window.run8_22 = () => { document.body.appendChild(document.createComment("JS Comment")); alert("Comment added"); };
    window.run8_23 = () => alert("Node Type: " + document.getElementById('d23').nodeType);
    window.run8_24 = () => document.getElementById('d24').style.background = "lightgreen";
    window.run8_25 = () => { document.getElementById('d25').removeAttribute('disabled'); document.getElementById('d25').value = "Enabled!"; };
}

// Logic Chapter 9
function initCh9Events() {
    const box = document.getElementById("hoverBox"), log = document.getElementById("log9");
    const focusInp = document.getElementById("focusInput"), formInp = document.getElementById("formInput");
    const parent = document.getElementById("parentContainer");
    if (box && log) {
        box.onmouseover = () => { box.style.background = "#189587ff"; box.style.color = "white"; log.textContent = "> MouseOver"; };
        box.onmouseout = () => { box.style.background = "transparent"; box.style.color = "black"; log.textContent = "> MouseOut"; };
        box.onclick = () => log.textContent = "> Clicked!";
    }
    if (focusInp) {
        focusInp.onfocus = () => document.getElementById("focusMsg").textContent = "Entered";
        focusInp.onblur = () => document.getElementById("focusMsg").textContent = "Exited";
    }
    if (formInp) formInp.oninput = (e) => document.getElementById("formMsg").textContent = "Live: " + e.target.value;
    if (parent) parent.onclick = (e) => { if (e.target.classList.contains('delegated-btn')) log.textContent = "> Clicked: " + e.target.textContent; };
}

// 6. CONTACT PAGE 
function showContact() {
    mainContent.innerHTML = ""; 
    const contactDiv = document.createElement("div");
    contactDiv.style.cssText = "background:white; padding:40px; border-radius:15px; max-width:550px; margin:30px auto; box-shadow:0 10px 30px rgba(0,0,0,0.08); border-top: 6px solid #1890ff;";
    contactDiv.innerHTML = `
        <h2 style="color:#001529; text-align:center; margin-bottom:25px;">Contact</h2>
        <div style="display:flex; flex-direction:column; gap:15px;">
            <input id="cName" placeholder="Full name" style="padding:15px; border:1px solid #ddd; border-radius:8px; font-size:15px; outline:none;">
            <input id="cEmail" type="email" placeholder="Email" style="padding:15px; border:1px solid #ddd; border-radius:8px; font-size:15px; outline:none;">
            <textarea id="cMsg" placeholder="Message" style="padding:15px; border:1px solid #ddd; border-radius:8px; font-size:15px; height:120px; resize:none; outline:none;"></textarea>
            <button onclick="handleContact()" style="padding:15px; background:#1890ff; color:white; border:none; border-radius:8px; font-weight:bold; font-size:16px; cursor:pointer; transition:0.3s;">
                Send Message
            </button>
            <p id="cStatus" style="text-align:center; font-weight:bold; min-height:20px; margin-top:10px;"></p>
        </div>
    `;
    mainContent.appendChild(contactDiv);
}

function handleContact() {
    const name = document.getElementById("cName").value.trim();
    const status = document.getElementById("cStatus");
    if(name) {
        status.style.color = "green";
        document.getElementById("cName").value = "";
        document.getElementById("cEmail").value = "";
        document.getElementById("cMsg").value = "";
    } else {
        status.style.color = "red";
        status.textContent = "Please enter your name.";
    }
}

// Start
loadPage("Home");