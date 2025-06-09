import { useSelector, useDispatch } from "react-redux";
import { useAuth } from "./useAuth";
import { useState } from "react";

export interface CartItem {
  sanityId: string;
  variantId?: string;
  quantity: number;
  priceAtAdd: number;
  productData: {
    title: string;
    image?: string;
    slug: string;
  };
}

export interface CartState {
  items: CartItem[];
  total: number;
  itemCount: number;
  isLoading: boolean;
}

export function useCart() {
  const { user, isAuthenticated } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Calculate totals
  const total = cartItems.reduce(
    (sum, item) => sum + item.priceAtAdd * item.quantity,
    0
  );
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = async (
    item: Omit<CartItem, "quantity"> & { quantity?: number }
  ) => {
    if (!isAuthenticated) {
      // Handle guest cart (localStorage)
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");
      const existingItemIndex = guestCart.findIndex(
        (cartItem: CartItem) =>
          cartItem.sanityId === item.sanityId &&
          cartItem.variantId === item.variantId
      );

      if (existingItemIndex >= 0) {
        guestCart[existingItemIndex].quantity += item.quantity || 1;
      } else {
        guestCart.push({ ...item, quantity: item.quantity || 1 });
      }

      localStorage.setItem("guestCart", JSON.stringify(guestCart));
      setCartItems(guestCart);
      return;
    }

    // Handle authenticated user cart (database)
    setIsLoading(true);
    try {
      const response = await fetch("/api/cart/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sanityId: item.sanityId,
          variantId: item.variantId,
          quantity: item.quantity || 1,
          priceAtAdd: item.priceAtAdd,
          productData: item.productData,
        }),
      });

      if (response.ok) {
        await fetchCart();
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateQuantity = async (
    sanityId: string,
    variantId: string | undefined,
    quantity: number
  ) => {
    if (!isAuthenticated) {
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");
      const updatedCart = guestCart.map((item: CartItem) =>
        item.sanityId === sanityId && item.variantId === variantId
          ? { ...item, quantity }
          : item
      );
      localStorage.setItem("guestCart", JSON.stringify(updatedCart));
      setCartItems(updatedCart);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/cart/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sanityId, variantId, quantity }),
      });

      if (response.ok) {
        await fetchCart();
      }
    } catch (error) {
      console.error("Error updating cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromCart = async (sanityId: string, variantId?: string) => {
    if (!isAuthenticated) {
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");
      const updatedCart = guestCart.filter(
        (item: CartItem) =>
          !(item.sanityId === sanityId && item.variantId === variantId)
      );
      localStorage.setItem("guestCart", JSON.stringify(updatedCart));
      setCartItems(updatedCart);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/cart/remove", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sanityId, variantId }),
      });

      if (response.ok) {
        await fetchCart();
      }
    } catch (error) {
      console.error("Error removing from cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const clearCart = async () => {
    if (!isAuthenticated) {
      localStorage.removeItem("guestCart");
      setCartItems([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/cart/clear", {
        method: "DELETE",
      });

      if (response.ok) {
        setCartItems([]);
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCart = async () => {
    if (!isAuthenticated) {
      const guestCart = JSON.parse(localStorage.getItem("guestCart") || "[]");
      setCartItems(guestCart);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/cart");
      if (response.ok) {
        const data = await response.json();
        setCartItems(data.items || []);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    items: cartItems,
    total,
    itemCount,
    isLoading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    fetchCart,
  };
}
