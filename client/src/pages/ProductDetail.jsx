import React, { useState, useEffect } from "react";
import { Button, Typography } from "@material-tailwind/react";
import axios from "axios";
import { useParams, Link } from "react-router-dom";
import CountUp from "react-countup";
import { Carousel } from "@material-tailwind/react";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  useEffect(() => {
  if (id) {
    fetch(`http://localhost:5000/api/products/${id}/related`)
      .then(res => res.json())
      .then(data => setRelatedProducts(data))
      .catch(err => console.error(err));
  }
}, [id]);
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(res.data);

        // gọi API lấy sản phẩm cùng brand
        const simRes = await axios.get(`http://localhost:5000/api/products`, {
          params: { brand: res.data.brand }, // dùng query param chuẩn
        });

        if (Array.isArray(simRes.data)) {
          setSimilarProducts(simRes.data.filter((p) => p._id !== res.data._id));
        } else {
          setSimilarProducts([]);
        }
      } catch (err) {
        console.error("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="container mx-auto px-6 py-10 space-y-12">
      {/* Top Layout */}
      <div className="grid grid-cols-1 md:grid-cols-10 gap-10">
        {/* Left: Carousel */}
        <div className="md:col-span-8">
          <Carousel
            className="rounded-xl shadow-lg"
            autoplay
            loop
            transition={{ duration: 0.7 }}
          >
            {(product.images?.length ? product.images : [product.image]).map(
              (img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`product-${index}`}
                  className="h-[500px] w-full object-cover"
                />
              )
            )}
          </Carousel>
        </div>

        {/* Right: Stats */}
        <div className="md:col-span-2 flex flex-col items-center justify-center gap-8 bg-gray-50 rounded-xl shadow p-6">
          {/* Horsepower */}
          <div className="text-center">
            <Typography variant="h6" className="text-gray-600">
              Công suất
            </Typography>
            <Typography variant="h4" className="font-bold text-blue-600">
              <CountUp
                end={parseInt(product.specs?.horsepower) || 0}
                duration={2}
              />{" "}
              hp
            </Typography>
          </div>

          {/* Top Speed */}
          <div className="text-center">
            <Typography variant="h6" className="text-gray-600">
              Tốc độ tối đa
            </Typography>
            <Typography variant="h4" className="font-bold text-green-600">
              <CountUp
                end={parseInt(product.specs?.topSpeed) || 0}
                duration={2}
              />{" "}
              km/h
            </Typography>
          </div>

          {/* Price */}
          <div className="text-center">
            <Typography variant="h6" className="text-gray-600">
              Giá
            </Typography>
            <Typography variant="h4" className="font-bold text-red-500">
              {product?.price
                ? `$${product.price.toLocaleString()}`
                : "Đang cập nhật"}
            </Typography>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-4">
            <Button color="blue">Thêm vào giỏ hàng</Button>
            <Button color="red">Mua ngay</Button>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-8">
  <h3 className="text-xl font-semibold mb-4">Sản phẩm liên quan</h3>
  {relatedProducts.length > 0 ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {relatedProducts.map((rp) => (
        <Link
          to={`/product/${rp._id}`}   // khi click sẽ chuyển đến chi tiết sản phẩm đó
          key={rp._id}
          className="border p-3 rounded-lg shadow hover:shadow-lg transition"
        >
          <img
            src={rp.image}
            alt={rp.name}
            className="h-40 w-full object-cover rounded"
          />
          <h4 className="mt-2 font-bold">{rp.name}</h4>
          <p className="text-green-600">
            {rp?.price
              ? rp.price.toLocaleString("vi-VN") + " VND"
              : "Đang cập nhật"}
          </p>
        </Link>
      ))}
    </div>
  ) : (
    <p>Không có sản phẩm liên quan</p>
  )}
</div>
    </div>
  );
}
