// Default admin code
let adminCode = localStorage.getItem('adminCode') || '2513';
let employees = JSON.parse(localStorage.getItem('employees') || '[]');

// Save employees to localStorage
function saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(employees));
}

// Login function
function login() {
    const name = document.getElementById('nameInput').value.trim();
    const code = document.getElementById('codeInput').value.trim();
    const msg = document.getElementById('loginMsg');

    if (!name || !code) {
        msg.textContent = 'Enter both name and code!';
        return;
    }

    // Admin login
    if (code === adminCode) {
        showPanel('adminPanel');
        renderEmployeeList();
        msg.textContent = '';
        return;
    }

    // Employee login
    const emp = employees.find(e => e.code === code && e.name === name);
    if (emp) {
        showPanel('employeePanel');
        document.getElementById('welcomeMsg').textContent = `Welcome ${emp.name}!`;
        renderSchedule(emp);
        msg.textContent = '';
    } else {
        msg.textContent = 'Invalid code or name!';
    }
}

// Show panel
function showPanel(panelId) {
    document.getElementById('loginPanel').classList.add('hidden');
    document.getElementById('adminPanel').classList.add('hidden');
    document.getElementById('employeePanel').classList.add('hidden');
    document.getElementById(panelId).classList.remove('hidden');
}

// Logout
function logout() {
    document.getElementById('loginPanel').classList.remove('hidden');
    document.getElementById('adminPanel').classList.add('hidden');
    document.getElementById('employeePanel').classList.add('hidden');
    document.getElementById('nameInput').value = '';
    document.getElementById('codeInput').value = '';
}

// Add employee
function addEmployee() {
    const name = document.getElementById('empName').value.trim();
    const email = document.getElementById('empEmail').value.trim();
    if (!name || !email) return alert('Enter name and email!');

    const code = Math.floor(1000 + Math.random() * 9000).toString();
    const link = `${window.location.origin}${window.location.pathname}?code=${code}&name=${encodeURIComponent(name)}`;

    const emp = { name, email, code, link, schedule: [], events: [], reports: [] };
    employees.push(emp);
    saveEmployees();

    alert(`Employee added!\nCode: ${code}\nLink: ${link}`);
    renderEmployeeList();
    document.getElementById('empName').value = '';
    document.getElementById('empEmail').value = '';
}

// Render employee list
function renderEmployeeList() {
    const list = document.getElementById('employeeList');
    list.innerHTML = '';
    employees.forEach(emp => {
        const li = document.createElement('li');
        li.textContent = `${emp.name} - Code: ${emp.code} - Link: ${emp.link}`;
        list.appendChild(li);
    });
}

// Update admin code
function updateAdminCode() {
    const code = document.getElementById('adminCode').value.trim();
    if (!code) return alert('Enter new admin code!');
    adminCode = code;
    localStorage.setItem('adminCode', adminCode);
    alert('Admin code updated!');
}

// Render schedule/events for employee
function renderSchedule(emp) {
    const container = document.getElementById('scheduleEvents');
    container.innerHTML = '';
    if (emp.schedule.length > 0) {
        const sTitle = document.createElement('h4'); sTitle.textContent = 'Schedule:'; container.appendChild(sTitle);
        const ul = document.createElement('ul');
        emp.schedule.forEach(item => { const li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
        container.appendChild(ul);
    }
    if (emp.events.length > 0) {
        const eTitle = document.createElement('h4'); eTitle.textContent = 'Events:'; container.appendChild(eTitle);
        const ul = document.createElement('ul');
        emp.events.forEach(item => { const li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
        container.appendChild(ul);
    }
}

// Submit report
function submitReport() {
    const report = document.getElementById('reportInput').value.trim();
    if (!report) return alert('Enter a report!');

    const name = document.getElementById('welcomeMsg').textContent.replace('Welcome ', '').replace('!', '');
    const emp = employees.find(e => e.name === name);
    if (!emp) return alert('Employee not found!');
    emp.reports.push(report);
    saveEmployees();
    document.getElementById('reportStatus').textContent = 'Report submitted!';
    document.getElementById('reportInput').value = '';
}

// Auto login via URL
window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const name = params.get('name');
    if (code && name) {
        const emp = employees.find(e => e.code === code && e.name === name);
        if (emp) {
            showPanel('employeePanel');
            document.getElementById('welcomeMsg').textContent = `Welcome ${emp.name}!`;
            renderSchedule(emp);
        }
    }
};
