import "./App.css";


const employees = [
{ id: 101, name: "Ravi", department: "IT", status: "Active" },
{ id: 102, name: "Priya", department: "HR", status: "Active" },
{ id: 103, name: "Kiran", department: "IT", status: "Active" },
{ id: 104, name: "Anjali", department: "Finance", status: "Inactive" },
];

function App() {
const activeCount = employees.filter(
(emp) => emp.status === "Active"
).length;

return (
<div className="container">
<header>
<h1>Employee Management</h1>
<span>Version 1.0</span>
</header>

<div className="cards">
<div className="card">
<p>Total Employees</p>
<h2>{employees.length}</h2>
</div>

<div className="card">
<p>Active Employees</p>
<h2>{activeCount}</h2>
</div>

<div className="card">
<p>Inactive Employees</p>
<h2>{employees.length - activeCount}</h2>
</div>
</div>

<section className="employee-details">
<h2>Employee Details</h2>

<div className="table-wrapper">
<table>
<thead>
<tr>
<th>ID</th>
<th>Name</th>
<th>Department</th>
<th>Status</th>
</tr>
</thead>

<tbody>
{employees.map((emp) => (
<tr key={emp.id}>
<td>{emp.id}</td>
<td>{emp.name}</td>
<td>{emp.department}</td>
<td>
<span className={emp.status.toLowerCase()}>
{emp.status}
</span>
</td>
</tr>
))}
</tbody>
</table>
</div>
</section>
</div>
);
}

export default App;
