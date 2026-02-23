import React from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { AiOutlineShopping } from "react-icons/ai";

import { useStateContext } from "../context/StateContext";
import { urlFor } from "../../lib/client";
import getStripe from "../../lib/getStripe";
import { eUSLocale } from "../../lib/utils";

import EmptyCart from "./Cart/EmptyCart";

const MiniCart = () => {
  const { totalPrice, totalQuantities, cartItems } = useStateContext();

  const handleCheckout = async () => {
    const stripe = await getStripe();

    const response = await fetch("/api/stripe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cartItems),
    });

    if (!response.ok) {
      toast.error("Checkout failed. Please try again.");
      return;
    }

    const data = await response.json();

    toast.loading("Redirecting to checkout...");

    await stripe.redirectToCheckout({
      sessionId: data.id,
    });
  };

  return (
    <div className="mini-cart-container">
      <span className="heading">
        Your Cart contains {totalQuantities} item
        {totalQuantities > 1 || totalQuantities === 0 ? "s" : ""}
      </span>

      {cartItems.length < 1 && (
        <EmptyCart>
          <AiOutlineShopping size={40} />
          <h3>Your shopping bag is empty</h3>
          <Link href="/shop">
            <button type="button" className="btn">
              Go to Shop
            </button>
          </Link>
        </EmptyCart>
      )}

      <div className="product-container">
        {cartItems.length >= 1 &&
          cartItems.map((item) => (
            <div className="product" key={item._id}>
              <span>
                <img
                  src={urlFor(item?.image[0])}
                  alt={item.name}
                  className="mini-cart-image"
                />
              </span>

              <span className="item-desc">
                <span>{item.name}</span>

                <span className="totals">
                  <span>{item.quantity}</span>
                  <span className="multiply">x</span>
                  <span>${eUSLocale(item.price)}</span>
                </span>
              </span>
            </div>
          ))}
      </div>

      {cartItems.length >= 1 && (
        <div className="mini-cart-bottom">
          <div className="total">
            <h3>${eUSLocale(totalPrice)}</h3>
          </div>

          <button type="button" className="btn" onClick={handleCheckout}>
            Pay with Stripe
          </button>
        </div>
      )}
    </div>
  );
};

export default MiniCart;
