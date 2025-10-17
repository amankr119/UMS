import React, { Suspense, lazy } from "react";
import axios from "axios";

import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate
} from "react-router-dom";

const CreateUser = lazy(() => import("./Components/CreateUser"));
const UserDetails = lazy(() => import("./Components/UserDetails"));

function UserManagementApp() {
  const api_url = "http://localhost:5500/users";

  const [users, setUsers] = React.useState([]);
  const [allUsers, setAllUsers] = React.useState([]);
  const [selectedUser, setSelectedUser] = React.useState("");

  // Fetch Users
  const fetchUsers = async (url) => {
    try {
      const response = await axios.get(url);
      setUsers(response.data);
      setAllUsers(response.data);
      console.log("User Data", response.data);
    } catch (error) {
      console.error("Error fetching Users", error);
    }
  };

  // Hadle Fetch Users
  React.useEffect(() => {
    fetchUsers(api_url);
  }, []);

  // Search User
  const handleSearch = async (e) => {
    e.preventDefault();

    const query = e.target.elements[0].value.trim().toLowerCase();
    if (!query || query === "") {
      setUsers(allUsers);
      return;
    }
    const searchResult = users.filter(
      (user) =>
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query) ||
        user.age.toString() === query
    );
    if (searchResult.length > 0) {
      setUsers(searchResult);
    } else {
      alert("No User Found");
      setUsers(allUsers);
    }
  };

  // Create User
  const handleUserAdded = async (newUser) => {
    try {
      const response = await axios.post(api_url, newUser);
      console.log("User Created Successfully", response.data);
    } catch (error) {
      console.error("Error adding user", error);
    }
    fetchUsers(api_url);
  };

  // Delete User
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    try {
      const response = await axios.delete(`${api_url}/${id}`);
      console.log("user Deleted Successfully", response.data);
      fetchUsers(api_url);
    } catch (error) {
      console.error("Error Deletting User", error);
    }
  };

  // Update User
  const handleUpdate = async (id, updateUser) => {
    try {
      const response = await axios.put(`${api_url}/${id}`, updateUser);
      console.log("User Updated Successfully", response.data);
      setSelectedUser("");
      fetchUsers(api_url);
    } catch (error) {
      console.error("Error Updating User", error);
    }
  };
  // Handle Edit Click
  const handleEditClick = (id) => {
    const user = users.find((u) => u._id === id);
    setSelectedUser(user);
  };

  return (
    <div>
      <Router>
        <Suspense
          fallback={<h3 style={{ textAlign: "center" }}>Loading...</h3>}
        >
          <Routes>
            {/* set Default path to /users */}
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route
              exact
              path="/users"
              element={
                <UserDetails
                  users={users}
                  onSearch={handleSearch}
                  onDelete={handleDelete}
                  onUpdate={handleEditClick}
                />
              }
            />
            <Route
              path="/users/create"
              element={<CreateUser onUserAdded={handleUserAdded} />}
            />
            <Route
              path="/users/update"
              element={
                <CreateUser
                  onUserUpdated={handleUpdate}
                  selectedUser={selectedUser}
                />
              }
            />
          </Routes>
        </Suspense>
      </Router>
    </div>
  );
}

export default UserManagementApp;
