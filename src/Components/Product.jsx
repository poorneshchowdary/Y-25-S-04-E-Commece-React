import React, { useEffect, useState } from 'react'
import '../App.css'
import Template from './Template'
import ShowProduct from './ShowProduct'
import cookies from 'js-cookie'

function Product() {

  const [result, setResult] = useState(null)

  const user = cookies.get("user")
    ? JSON.parse(cookies.get("user"))
    : null;

  function fetchProduct() {

    if (localStorage.getItem("cache")) {
      console.log("from cache");
      setResult(JSON.parse(localStorage.getItem("cache")));
      return;
    }

    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(json => {
        setResult(json);
        localStorage.setItem("cache", JSON.stringify(json));
      });
  }

  useEffect(() => {
    fetchProduct();
  }, []);

  if (!result)
    return (
      <div className="main-content common">
        <p>
          <b><i><u>Welcome! {user?.email || "Guest"}</u></i></b>
        </p>
        <Template />
      </div>
    );

  return (
    <div className="main-content common">
      <p>
        <b><i><u>Welcome! {user?.email || "Guest"}</u></i></b>
      </p>
      <ShowProduct result={result} />
    </div>
  );
}

export default Product;