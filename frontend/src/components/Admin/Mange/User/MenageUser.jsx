
import {
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem
} from "@mui/material";

import { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import toast from "react-hot-toast";

export default function MenageUser() {

  const [users, setUsers] = useState(
    (JSON.parse(localStorage.getItem("users")) || []).map(
      (user, index) => ({
        ...user,
        id: user.id ?? index + 1
      })
    )
  );

  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");

  // Save users
  const save = (data) => {
    setUsers(data);
    localStorage.setItem("users", JSON.stringify(data));
    setOpen(false);
  };

  // Add user
  const addUser = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setPassword("");
    setRole("User");
    setOpen(true);
  };

  // Edit user
  const editUser = (id) => {
    const user = users.find((user) => user.id === id);

    setEditId(id);
    setName(user.name);
    setEmail(user.email);
    setPassword(user.password || "");
    setRole(user.role || "User");
    setOpen(true);
  };

  // Add and Update user
  const handleSave = () => {

    if (name === "" || email === "" || password === "") {
      toast.error("Please fill all fields");
      return;
    }

    try {
      let newUsers;

      if (editId === null) {
        newUsers = [
          ...users,
          { id: Date.now(), name, email, password, role }
        ];
      } else {
        newUsers = users.map((user) =>
          user.id === editId
            ? { ...user, name, email, password, role }
            : user
        );
      }

      save(newUsers);
      toast.success(
        editId === null
          ? "User Added Successfully"
          : "User Updated Successfully"
      );

    } catch (error) {
      console.log(error);
    }
  };

  // Delete user
  const deleteUser = (id) => {

    try {
      const newUsers = users.filter((user) => user.id !== id);

      save(newUsers);
      toast.success("User Deleted Successfully");

    } catch (error) {
      console.log(error);
    }
  };

  // Update user role
  const updateUserRole = (id, newRole) => {

    try {
      const newUsers = users.map((user) =>
        user.id === id
          ? { ...user, role: newRole }
          : user
      );

      save(newUsers);
      toast.success("User Role Updated Successfully");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Box sx={{ p: 3 }}>

      <Button
        variant="contained"
        startIcon={<AddIcon />}
        onClick={addUser}
      >
        Add User
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>#</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Role</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {users.map((user, index) => (
            <TableRow key={user.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>

              <TableCell>
                <TextField
                  select
                  size="small"
                  value={user.role || "User"}
                  onChange={(e) =>
                    updateUserRole(user.id, e.target.value)
                  }
                >
                  <MenuItem value="User">User</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                </TextField>
              </TableCell>

              <TableCell>
                <IconButton onClick={() => editUser(user.id)}>
                  <EditIcon />
                </IconButton>

                <IconButton
                  color="error"
                  onClick={() => deleteUser(user.id)}
                >
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>
          {editId === null ? "Add User" : "Edit User"}
        </DialogTitle>

        <DialogContent>

          <TextField
            label="Name"
            fullWidth
            margin="normal"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Email"
            fullWidth
            margin="normal"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            label="Password"
            type="password"
            fullWidth
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <TextField
            select
            label="Role"
            fullWidth
            margin="normal"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <MenuItem value="User">User</MenuItem>
            <MenuItem value="Admin">Admin</MenuItem>
          </TextField>

        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>
            Cancel
          </Button>

          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

    </Box>
  );
}
