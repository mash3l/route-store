import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export let CartContext = createContext();

const API_BASE = "https://ecommerce.routemisr.com/api/v1";
const GUEST_CART_KEY = "guestCart";

// ---------- Guest cart (localStorage) helpers ----------
// Guest cart is only used when the visitor is not logged in. It mirrors the
// shape returned by the real /cart endpoint so every component that reads a
// cart response (Cart.jsx, Checkout.jsx, Navbar.jsx...) keeps working
// without needing to know whether it is talking to the server or to
// localStorage.

function readGuestCart() {
  try {
    const raw = localStorage.getItem(GUEST_CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeGuestCart(items) {
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
}

function buildGuestResponse(items) {
  const totalCartPrice = items.reduce((sum, item) => sum + item.price * item.count, 0);
  const numOfCartItems = items.reduce((sum, item) => sum + item.count, 0);

  return {
    data: {
      status: "success",
      message: "success",
      numOfCartItems,
      data: {
        _id: "guest-cart",
        cartOwner: null,
        totalCartPrice,
        products: items.map((item) => ({
          _id: item.productId,
          count: item.count,
          price: item.price,
          product: {
            ...item.product,
            id: item.productId,
            _id: item.productId,
          },
        })),
      },
    },
  };
}

export default function CartContextProvider({ children }) {
  const [numOfCartItems, setNumOfCartItems] = useState(() =>
    readGuestCart().reduce((sum, item) => sum + item.count, 0)
  );

  function getHeaders() {
    const token = localStorage.getItem("userToken");
    return token ? { token } : null;
  }

  // ---------------- READ CART ----------------
  function getLoggedUserCart() {
    const headers = getHeaders();

    if (!headers) {
      const response = buildGuestResponse(readGuestCart());
      setNumOfCartItems(response.data.numOfCartItems);
      return Promise.resolve(response);
    }

    return axios
      .get(`${API_BASE}/cart`, { headers })
      .then((res) => {
        setNumOfCartItems(res.data.numOfCartItems);
        return res;
      })
      .catch((err) => err);
  }

  // ---------------- ADD ----------------
  async function addProductToCart(productId, product = null) {
    const headers = getHeaders();

    if (!headers) {
      let productData = product;
      if (!productData) {
        try {
          const { data } = await axios.get(`${API_BASE}/products/${productId}`);
          productData = data.data;
        } catch (err) {
          return { data: { status: "error" }, error: err };
        }
      }

      const items = readGuestCart();
      const existing = items.find((item) => item.productId === productId);

      if (existing) {
        existing.count += 1;
      } else {
        items.push({
          productId,
          count: 1,
          price: productData.price,
          product: productData,
        });
      }

      writeGuestCart(items);
      const response = buildGuestResponse(items);
      setNumOfCartItems(response.data.numOfCartItems);
      return response;
    }

    return axios
      .post(`${API_BASE}/cart`, { productId }, { headers })
      .then((res) => {
        if (res.data.status === "success") {
          setNumOfCartItems(res.data.numOfCartItems);
        }
        return res;
      })
      .catch((err) => err);
  }

  // ---------------- UPDATE COUNT ----------------
  function updateCartItemCount(productId, count) {
    const headers = getHeaders();

    if (!headers) {
      let items = readGuestCart();

      if (count <= 0) {
        items = items.filter((item) => item.productId !== productId);
      } else {
        const existing = items.find((item) => item.productId === productId);
        if (existing) existing.count = count;
      }

      writeGuestCart(items);
      const response = buildGuestResponse(items);
      setNumOfCartItems(response.data.numOfCartItems);
      return Promise.resolve(response);
    }

    return axios
      .put(`${API_BASE}/cart/${productId}`, { count }, { headers })
      .then((res) => {
        if (res.data.status === "success") setNumOfCartItems(res.data.numOfCartItems);
        return res;
      })
      .catch((err) => err);
  }

  // ---------------- DELETE ONE ----------------
  function deleteCartItem(productId) {
    const headers = getHeaders();

    if (!headers) {
      const items = readGuestCart().filter((item) => item.productId !== productId);
      writeGuestCart(items);
      const response = buildGuestResponse(items);
      setNumOfCartItems(response.data.numOfCartItems);
      return Promise.resolve(response);
    }

    return axios
      .delete(`${API_BASE}/cart/${productId}`, { headers })
      .then((res) => {
        if (res.data.status === "success") setNumOfCartItems(res.data.numOfCartItems);
        return res;
      })
      .catch((err) => err);
  }

  // ---------------- CLEAR ----------------
  function clearCart() {
    const headers = getHeaders();

    if (!headers) {
      writeGuestCart([]);
      setNumOfCartItems(0);
      return Promise.resolve({ data: { message: "success" } });
    }

    return axios
      .delete(`${API_BASE}/cart`, { headers })
      .then((res) => {
        if (res.data.message === "success") setNumOfCartItems(0);
        return res;
      })
      .catch((err) => err);
  }

  // ---------------- MERGE GUEST CART INTO SERVER CART ----------------
  // Called right after a successful login/registration so a visitor who
  // added products before signing in doesn't lose their selection.
  async function mergeGuestCart() {
    const headers = getHeaders();
    const guestItems = readGuestCart();
    if (!headers || guestItems.length === 0) return;

    for (const item of guestItems) {
      try {
        await axios.post(`${API_BASE}/cart`, { productId: item.productId }, { headers });
        if (item.count > 1) {
          await axios.put(
            `${API_BASE}/cart/${item.productId}`,
            { count: item.count },
            { headers }
          );
        }
      } catch {
        // If a product failed to merge (e.g. it was removed), skip it and
        // keep merging the rest of the guest cart instead of failing.
      }
    }

    writeGuestCart([]);
    await getLoggedUserCart();
  }

  useEffect(() => {
    getLoggedUserCart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <CartContext.Provider
      value={{
        numOfCartItems,
        setNumOfCartItems,
        addProductToCart,
        getLoggedUserCart,
        updateCartItemCount,
        deleteCartItem,
        clearCart,
        mergeGuestCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
