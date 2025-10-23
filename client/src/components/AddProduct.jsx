import { useState } from "react";
import {
  Input,
  Button,
  Textarea,
  Checkbox,
  Typography,
  Card,
  CardBody,
} from "@material-tailwind/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

const DraggableImage = ({ img, index, moveImage, removeImage }) => {
  const [, ref] = useDrag({
    type: "image",
    item: { index },
  });

  const [, drop] = useDrop({
    accept: "image",
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveImage(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
  });

  return (
    <div ref={(node) => ref(drop(node))} className="relative w-32 h-28">
      <img
        src={img.preview}
        alt={`img-${index}`}
        className="w-full h-full object-cover rounded-lg border"
      />
      <button
        type="button"
        onClick={() => removeImage(index)}
        className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 p-1 rounded-full text-white"
      >
        <XMarkIcon className="h-4 w-4" />
      </button>
      <div className="text-center text-xs mt-1">
        {index === 0 ? "Main" : `Sub ${index}`}
      </div>
    </div>
  );
};

export default function AddProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    model: "",
    category: "Electric",
    price: "",
    description: "",
    batteryCapacity: "",
    range: "",
    chargingTime: "",
    topSpeed: "",
    horsepower: "",
    torque: "",
    inStock: true,
    quantity: "",
    isFeatured: false,
  });

  const [selectedImages, setSelectedImages] = useState([]);

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setSelectedImages((prev) => [...prev, ...previews]);
  };

  const moveImage = (fromIndex, toIndex) => {
    const updated = [...selectedImages];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    setSelectedImages(updated);
  };

  const removeImage = (index) => {
    const updated = [...selectedImages];
    updated.splice(index, 1);
    setSelectedImages(updated);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const token = localStorage.getItem("token");
  if (!token) return alert("You must be logged in.");

  const form = new FormData();
  Object.entries(formData).forEach(([key, val]) => {
    form.append(key, val);
  });
  selectedImages.forEach((img) => {
    form.append("images", img.file);
  });

  try {
    const res = await fetch("http://localhost:5000/api/products", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: form,
    });

    const data = await res.json();

    if (res.ok) {
      alert("✅ Product added successfully!");
      console.log("Server response:", data); // Log product trả về từ backend

      // Reset form
      setFormData({
        name: "",
        brand: "",
        model: "",
        category: "Electric",
        price: "",
        description: "",
        batteryCapacity: "",
        range: "",
        chargingTime: "",
        topSpeed: "",
        horsepower: "",
        torque: "",
        inStock: true,
        quantity: "",
        isFeatured: false,
      });
      setSelectedImages([]);
    } else {
      alert("❌ Failed to add product: " + (data.message || res.status));
    }
  } catch (err) {
    console.error("Error:", err);
    alert("Something went wrong.");
  }
};


  return (
    <DndProvider backend={HTML5Backend}>
      <Card className="w-full p-6 max-w-6xl mx-auto">
        <Typography variant="h4" color="blue-gray" className="mb-4">
          Add New Product
        </Typography>
        <CardBody>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Name" name="name" value={formData.name} onChange={handleChange} required />
            <Input label="Brand" name="brand" value={formData.brand} onChange={handleChange} required />
            <Input label="Model" name="model" value={formData.model} onChange={handleChange} required />
            <Input label="Price" name="price" type="number" value={formData.price} onChange={handleChange} required />
            <Input label="Quantity" name="quantity" type="number" value={formData.quantity} onChange={handleChange} required />

            {/* Image Upload */}
            <div className="md:col-span-2">
              <Input label="Upload Images" type="file" multiple onChange={handleImageChange} />
              <div className="flex gap-4 mt-2 overflow-x-auto py-2">
                {selectedImages.map((img, index) => (
                  <DraggableImage
                    key={index}
                    img={img}
                    index={index}
                    moveImage={moveImage}
                    removeImage={removeImage}
                  />
                ))}
              </div>
              <Typography variant="small" color="gray" className="mt-1">
                Drag to reorder. First image will be main.
              </Typography>
            </div>

            <Input label="Battery Capacity" name="batteryCapacity" value={formData.batteryCapacity} onChange={handleChange} />
            <Input label="Range" name="range" value={formData.range} onChange={handleChange} />
            <Input label="Charging Time" name="chargingTime" value={formData.chargingTime} onChange={handleChange} />
            <Input label="Top Speed" name="topSpeed" value={formData.topSpeed} onChange={handleChange} />
            <Input label="Horsepower" name="horsepower" value={formData.horsepower} onChange={handleChange} />
            <Input label="Torque" name="torque" value={formData.torque} onChange={handleChange} />

            <div className="md:col-span-2">
              <Textarea label="Description" name="description" value={formData.description} onChange={handleChange} />
            </div>

            <div className="flex items-center gap-4">
              <Checkbox name="inStock" checked={formData.inStock} onChange={handleChange} label="In Stock" />
              <Checkbox name="isFeatured" checked={formData.isFeatured} onChange={handleChange} label="Featured Product" />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <Button type="submit" color="blue">Add Product</Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </DndProvider>
  );
}
