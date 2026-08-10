const KEY="peoplehub_employees";
const defaults=[
{name:"Arun Kumar",id:"EMP-1001",email:"arun.kumar@company.com",phone:"+91 98765 10001",department:"Engineering",role:"Senior Software Engineer",joining:"2022-03-14",status:"Active"},
{name:"Priya Sharma",id:"EMP-1002",email:"priya.sharma@company.com",phone:"+91 98765 10002",department:"Human Resources",role:"HR Manager",joining:"2021-08-20",status:"Active"},
{name:"Rahul Menon",id:"EMP-1003",email:"rahul.menon@company.com",phone:"+91 98765 10003",department:"Technology Operations",role:"Technology Lead",joining:"2020-06-11",status:"Active"},
{name:"Divya Raj",id:"EMP-1004",email:"divya.raj@company.com",phone:"+91 98765 10004",department:"Finance",role:"Financial Analyst",joining:"2023-01-09",status:"On Leave"},
{name:"Karthik Anand",id:"EMP-1005",email:"karthik.anand@company.com",phone:"+91 98765 10005",department:"Marketing",role:"Marketing Manager",joining:"2022-11-02",status:"Active"},
{name:"Meera Krishnan",id:"EMP-1006",email:"meera.krishnan@company.com",phone:"+91 98765 10006",department:"Sales",role:"Sales Executive",joining:"2024-02-18",status:"Active"}];
let employees=JSON.parse(localStorage.getItem(KEY))||defaults;

document.addEventListener("DOMContentLoaded",()=>{populateDepartmentFilter();renderEmployees();renderDepartments();updateStatistics();updateClock();setInterval(updateClock,1000);if(localStorage.getItem("theme")==="dark")document.body.classList.add("dark")});

function renderEmployees(){
 const table=document.getElementById("employeeTable"),search=document.getElementById("searchInput").value.toLowerCase(),dept=document.getElementById("departmentFilter").value,status=document.getElementById("statusFilter").value;
 const list=employees.filter(e=>(e.name.toLowerCase().includes(search)||e.email.toLowerCase().includes(search)||e.id.toLowerCase().includes(search))&&(!dept||e.department===dept)&&(!status||e.status===status));
 table.innerHTML=list.length?list.map(e=>{const i=employees.indexOf(e),sc=e.status==="Active"?"active":e.status==="On Leave"?"leave":"inactive";return `<tr><td><div class="employee"><div class="employee-avatar">${initials(e.name)}</div><div><strong>${esc(e.name)}</strong><small>${esc(e.email)}</small></div></div></td><td>${esc(e.id)}</td><td>${esc(e.department)}</td><td>${esc(e.role)}</td><td>${formatDate(e.joining)}</td><td><span class="status ${sc}">${e.status}</span></td><td><div class="action-buttons"><button class="action-button" onclick="editEmployee(${i})">✎</button><button class="action-button" onclick="deleteEmployee(${i})">×</button></div></td></tr>`}).join(""):`<tr><td colspan="7" style="text-align:center;padding:40px">No employees found.</td></tr>`;
}
function updateStatistics(){document.getElementById("totalEmployees").textContent=employees.length;document.getElementById("activeEmployees").textContent=employees.filter(e=>e.status==="Active").length;document.getElementById("leaveEmployees").textContent=employees.filter(e=>e.status==="On Leave").length;document.getElementById("departmentCount").textContent=new Set(employees.map(e=>e.department)).size}
function renderDepartments(){const c=document.getElementById("departmentCards"),m={};employees.forEach(e=>m[e.department]=(m[e.department]||0)+1);c.innerHTML=Object.entries(m).map(([d,n])=>`<div class="department-card"><div class="department-top"><div class="department-icon">▦</div><div class="department-count">${n}</div></div><h3>${esc(d)}</h3><p>${n===1?"1 employee":n+" employees"}</p></div>`).join("")}
function populateDepartmentFilter(){const s=document.getElementById("departmentFilter"),old=s.value,d=[...new Set(employees.map(e=>e.department))].sort();s.innerHTML='<option value="">All Departments</option>'+d.map(x=>`<option>${esc(x)}</option>`).join("");s.value=d.includes(old)?old:""}
function openEmployeeModal(){document.getElementById("employeeForm").reset();document.getElementById("employeeIndex").value="";document.getElementById("modalTitle").textContent="Add Employee";document.getElementById("employeeModal").classList.remove("hidden")}
function closeEmployeeModal(){document.getElementById("employeeModal").classList.add("hidden")}
document.getElementById("employeeForm").addEventListener("submit",e=>{e.preventDefault();const idx=document.getElementById("employeeIndex").value,emp={name:v("employeeName"),id:v("employeeId"),email:v("employeeEmail"),phone:v("employeePhone"),department:v("employeeDepartment"),role:v("employeeRole"),joining:v("employeeJoining"),status:v("employeeStatus")};if(idx===""){employees.push(emp);showToast("Employee added successfully")}else{employees[+idx]=emp;showToast("Employee updated successfully")}save();populateDepartmentFilter();renderEmployees();renderDepartments();updateStatistics();closeEmployeeModal()});
function editEmployee(i){const e=employees[i];document.getElementById("modalTitle").textContent="Edit Employee";document.getElementById("employeeIndex").value=i;["Name","Id","Email","Phone","Department","Role","Joining","Status"].forEach(k=>document.getElementById("employee"+k).value=e[k.toLowerCase()==="id"?"id":k.toLowerCase()]);document.getElementById("employeeModal").classList.remove("hidden")}
function deleteEmployee(i){if(!confirm(`Delete ${employees[i].name}?`))return;employees.splice(i,1);save();populateDepartmentFilter();renderEmployees();renderDepartments();updateStatistics();showToast("Employee deleted successfully")}
function save(){localStorage.setItem(KEY,JSON.stringify(employees))}
function exportEmployees(){const headers=["Name","Employee ID","Email","Phone","Department","Role","Joining Date","Status"],rows=employees.map(e=>[e.name,e.id,e.email,e.phone,e.department,e.role,e.joining,e.status]),csv=[headers,...rows].map(r=>r.map(x=>`"${String(x).replaceAll('"','""')}"`).join(",")).join("\n"),a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="employees.csv";a.click();showToast("Employee data exported")}
function toggleTheme(){document.body.classList.toggle("dark");localStorage.setItem("theme",document.body.classList.contains("dark")?"dark":"light")}
function toggleSidebar(){document.querySelector(".sidebar").classList.toggle("open")}
function updateClock(){document.getElementById("clock").textContent=new Date().toLocaleString([],{weekday:"short",hour:"2-digit",minute:"2-digit",second:"2-digit"})}
function showToast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.remove("hidden");clearTimeout(window.tt);window.tt=setTimeout(()=>t.classList.add("hidden"),3000)}
function initials(n){return n.split(" ").map(x=>x[0]).slice(0,2).join("").toUpperCase()}
function formatDate(d){return d?new Date(d).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"-"}
function v(id){return document.getElementById(id).value.trim()}
function esc(v){return String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}
