import { useEffect, useState } from "react";
import {
  Card, CardHeader, CardBody, CardFooter, Typography,
  Input, Button, Chip, Alert
} from "@material-tailwind/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

const TABLE_HEAD = ["Name", "Price", "Category", "Description", "Created At", ""];

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [alertMsg, setAlertMsg] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const fetchProducts = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await fetch("http://localhost:5000/api/products", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    console.log("API response:", data);

    // fix chỗ này
    if (Array.isArray(data)) {
      setProducts(data);
    } else if (data.products && Array.isArray(data.products)) {
      setProducts(data.products);
    } else {
      setProducts([]);
    }
  } catch (err) {
    console.error("Failed to fetch products", err);
  }
};


  useEffect(() => {
    fetchProducts();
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
    if (!confirm("Are you sure you want to delete this product?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        showSuccessAlert("Product deleted successfully");
        fetchProducts();
      }
    } catch (err) {
      console.error("Error deleting product", err);
    }
  };

  const handleEdit = async (product) => {
    const newName = prompt("Enter new product name:", product.name);
    if (!newName || newName === product.name) return;

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:5000/api/products/${product._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: newName }),
      });

      if (res.ok) {
        showSuccessAlert("Product updated successfully");
        fetchProducts();
      }
    } catch (err) {
      console.error("Error updating product", err);
    }
  };

  return (
    <Card className="w-full h-full">
      {showAlert && (
        <Alert color="green" className="mb-4" onClose={() => setShowAlert(false)}>
          {alertMsg}
        </Alert>
      )}

      <CardHeader floated={false} shadow={false} className="rounded-none">
        <div className="mb-4 flex justify-between items-center">
          <div>
            <Typography variant="h5" color="blue-gray">
              Products
            </Typography>
            <Typography color="gray" className="text-sm">
              Manage your products here
            </Typography>
          </div>
          <div className="w-72">
            <Input label="Search" icon={<MagnifyingGlassIcon className="h-5 w-5" />} />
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
            {products.map((product) => (
              <tr key={product._id} className="even:bg-gray-50">
                <td className="p-4">{product.name}</td>
                <td className="p-4">${product.price}</td>
                <td className="p-4">
                  <Chip value={product.category} color="blue" size="sm" />
                </td>
                <td className="p-4">{product.description}</td>
                <td className="p-4">
                  {new Date(product.createdAt).toLocaleDateString()}
                </td>
                <td className="p-4 text-right">
                  <Button size="sm" variant="outlined" onClick={() => handleEdit(product)} style={{ backgroundColor: '#f3f3f3', marginRight: '10px' }}>Edit</Button>
                  <Button size="sm" variant="outlined" onClick={() => handleDelete(product._id)} style={{ backgroundColor: '#f3f3f3' }}>Delete</Button>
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
