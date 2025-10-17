import React from "react";
import { Link } from "react-router-dom";

import "./UserDetails.css";

function UserDetails({ users, onSearch, onDelete, onUpdate }) {
  return (
    <div className="container">
      <div className="searchCreate">
        <form className="searchForm" onSubmit={onSearch}>
          <input
            className="searchInput"
            type="text"
            placeholder="Search by name, email or age"
          />
          <button className="searchButton" type="submit">
            Search
          </button>
        </form>
        <Link to="/users/create">
          <button className="createBtn">Createuser</button>
        </Link>
      </div>

      <table className="table">
        <thead className="tableHead">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Action</th>
            <th>Update</th>
          </tr>
        </thead>
        {users.length > 0 ? (
          <tbody className="tableBody">
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>
                  <button onClick={() => onDelete(user._id)}>Delete</button>
                </td>
                <td>
                  <Link to="/users/update"><button onClick={() => onUpdate(user._id)}>Edit</button></Link>
                </td>
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody className="tableBody">
            <tr>
              <td colSpan="3">No Users Found</td>{" "}
              {/* Use colSpan to center the message */}
            </tr>
          </tbody>
        )}
      </table>
    </div>
  );
}

export default UserDetails;
