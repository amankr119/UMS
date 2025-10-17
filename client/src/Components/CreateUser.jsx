import React from "react";
import { useNavigate } from "react-router-dom";

function CreateUser({ onUserAdded, onUserUpdated, selectedUser }) {
  const style = {
    container: {
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    },
    form: {
      width: "60%",
      backgroundColor: "rgb(225, 218, 218)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      borderRadius: "2px",
      paddingTop: "10px",
      paddingBottom: "10px",
      borderLeft: "2px solid black"
    },
    input: {
      width: "60%",
      margin: "2px",
      padding: "5px",
      outline: "none"
    },

    button: {
      backgroundColor: "#97b698ff",
      width: "30%",
      marginTop: "10px",
      padding: "5px 10px",
      color: "white",
      border: "none",
      borderRadius: "2px",
      cursor: "pointer",
      fontWeight: "bold"
    }
  };

  const [form, setForm] = React.useState({ name: "", email: "", age: "" });
  const navigate = useNavigate();

  // If you are updating a user, pre-fill the form with existing data
  React.useEffect(() => {
    if (selectedUser) {
      setForm({
        name: selectedUser.name,
        email: selectedUser.email,
        age: selectedUser.age
      });
    } else {
      setForm({ name: "", email: "", age: "" });
    }
  }, [selectedUser]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.age) {
      alert("All Fields are required");
      return;
    }
    if (selectedUser) {
      // Update Exising User
      await onUserUpdated(selectedUser._id, form);
      alert("User Updated Successfully");
      navigate("/users");
    } else {
      await onUserAdded(form);
      alert("User Created Successfully");
      navigate("/users");
    }
    setForm({ name: "", email: "", age: "" });
  };

  return (
    <div style={style.container}>
      <h2>{selectedUser ? "Update User" : "Create User"}</h2>
      <form onSubmit={handleSubmit} style={style.form}>
        <input
          type="text"
          name="name"
          value={form.name}
          placeholder="Enter Name"
          onChange={handleChange}
          style={style.input}
        />
        <input
          type="email"
          name="email"
          value={form.email}
          placeholder="Enter Email"
          onChange={handleChange}
          style={style.input}
        />
        <input
          type="number"
          name="age"
          value={form.age}
          placeholder="Enter Age"
          onChange={handleChange}
          style={style.input}
        />
        <button type="submit" style={style.button}>
          {selectedUser ? "Update" : "Submit"}
        </button>
      </form>
    </div>
  );
}

export default CreateUser;
