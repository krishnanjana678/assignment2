import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 text-white flex justify-between">
      <h1 className="text-xl font-bold">Employee Dashboard</h1>
      <div className="space-x-4">
        <Link to="/" className="hover:underline">Home</Link>
        <Link to="/form" className="hover:underline">Employee Form</Link>
      </div>
    </nav>
  );
}

function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {data.map((user) => (
        <div key={user.id} className="p-4 shadow-lg rounded-lg bg-white">
          <p><strong>ID:</strong> {user.id}</p>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>
      ))}
    </div>
  );
}

function EmployeeForm() {
  const [formData, setFormData] = useState({
    name: "",
    designation: "",
    location: "",
    salary: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Employee Added:\nName: ${formData.name}\nDesignation: ${formData.designation}\nLocation: ${formData.location}\nSalary: ${formData.salary}`);
    setFormData({ name: "", designation: "", location: "", salary: "" });
  };

  return (
    <div className="p-6 flex justify-center">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg p-6 rounded-xl w-full max-w-md space-y-4">
        <h2 className="text-xl font-bold mb-4 text-center">Add Employee</h2>
        <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} className="border p-2 w-full rounded" required />
        <input type="text" name="designation" placeholder="Designation" value={formData.designation} onChange={handleChange} className="border p-2 w-full rounded" required />
        <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} className="border p-2 w-full rounded" required />
        <input type="number" name="salary" placeholder="Salary" value={formData.salary} onChange={handleChange} className="border p-2 w-full rounded" required />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Submit</button>
      </form>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<EmployeeForm />} />
      </Routes>
    </Router>
  );
}
