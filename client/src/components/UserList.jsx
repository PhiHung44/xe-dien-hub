import { useEffect, useState } from "react";
import {
  Card, CardHeader, CardBody, CardFooter, Typography,
  Input, Button, Chip, Alert
} from "@material-tailwind/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const TABLE_HEAD = ["Username", "Email", "Phone", "Role", "Created At", ""];

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [alertMsg, setAlertMsg] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const showSuccessAlert = (message) => {
    setAlertMsg(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
      setAlertMsg("");
    }, 3000);
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        showSuccessAlert("User deleted successfully");
        fetchUsers();
      }
    } catch (err) {
      console.error("Error deleting user", err);
    }
  };

  const handleEdit = async (user) => {
    const newRole = prompt("Enter new role:", user.role);
    if (!newRole || newRole === user.role) return;

    try {
      const res = await fetch(`http://localhost:5000/api/users/${user._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole })
      });

      if (res.ok) {
        showSuccessAlert("User updated successfully");
        fetchUsers();
      }
    } catch (err) {
      console.error("Error updating user", err);
    }
  };

  return (
    <Card className="w-full h-full">
      {showAlert && (
        <Alert
          color="green"
          className="mb-4"
          onClose={() => setShowAlert(false)}
        >
          {alertMsg}
        </Alert>
      )}

      <CardHeader floated={false} shadow={false} className="rounded-none">
        <div className="mb-4 flex justify-between items-center">
          <div>
            <Typography variant="h5" color="blue-gray">
              Users
            </Typography>
            <Typography color="gray" className="text-sm">
              Manage registered users
            </Typography>
          </div>
          <div className="w-72">
            <Input
              label="Search"
              icon={<MagnifyingGlassIcon className="h-5 w-5" />}
            />
          </div>
        </div>
      </CardHeader>

      <CardBody className="overflow-auto px-0">
        <table className="w-full min-w-max text-left table-auto">
          <thead>
            <tr>
              {TABLE_HEAD.map((head) => (
                <th key={head} className="bg-gray-100 p-4 text-gray-700 font-medium">
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="even:bg-gray-50">
                <td className="p-4">{user.username}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4">{user.phone}</td>
                <td className="p-4">
                  <Chip value={user.role} color="blue" size="sm" style={{ textAlign: 'center' }} />
                </td>
                <td className="p-4">
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4 text-right">
                  <Button size="sm" variant="outlined" onClick={() => handleEdit(user)} style={{ backgroundColor: '#f3f3f3', marginRight: '10px' }}>Edit</Button>
                  <Button size="sm" variant="outlined" onClick={() => handleDelete(user._id)} style={{ backgroundColor: '#f3f3f3' }}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardBody>

      <CardFooter className="flex justify-between p-4 border-t">
        <Typography variant="small" color="blue-gray">
          Page 1 of 1
        </Typography>
        <div className="flex gap-2">
          <Button size="sm" variant="outlined" style={{ backgroundColor: '#f3f3f3' }}>Previous</Button>
          <Button size="sm" variant="outlined" style={{ backgroundColor: '#f3f3f3' }}>Next</Button>
        </div>
      </CardFooter>
    </Card>
  );
}
