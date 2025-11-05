import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved
      ? JSON.parse(saved)
      : null; 
  });

  // ✅ Save user to LS & state
  const updateUser = (data) => {
    setUser(data);
    localStorage.setItem("user", JSON.stringify(data));
  };

  // ✅ Register User (local)
  const register = ({ name, email, password }) => {
    const newUser = {
      name,
      email,
      password, // ✅ Save password
      addresses: [], // ✅ Store multiple addresses
      orders: []
    };

    updateUser(newUser);
  };

  // ✅ Login
  const login = ({ email, password }) => {
    const saved = JSON.parse(localStorage.getItem("user"));

    if (!saved || saved.email !== email || saved.password !== password) {
      throw new Error("Invalid credentials");
    }

    updateUser(saved);
  };

  // ✅ Logout
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // ✅ Add Address
  const addAddress = (address) => {
    const updated = {
      ...user,
      addresses: [...(user.addresses || []), address]
    };
    updateUser(updated);
  };

  // ✅ Delete Address
  const deleteAddress = (index) => {
    const updated = {
      ...user,
      addresses: user.addresses.filter((_, i) => i !== index)
    };
    updateUser(updated);
  };

  // ✅ Edit Address
  const editAddress = (index, updatedAddress) => {
    const updated = {
      ...user,
      addresses: user.addresses.map((addr, i) =>
        i === index ? updatedAddress : addr
      ),
    };
    updateUser(updated);
  };
  // ✅ Add Order
const addOrder = (order) => {
  const updated = {
    ...user,
    orders: user.orders ? [...user.orders, order] : [order],
  };
  updateUser(updated);
};


  // ✅ Set default address (move first)
  const setDefaultAddress = (index) => {
    const arr = [...user.addresses];
    const [first] = arr.splice(index, 1);
    const updated = { ...user, addresses: [first, ...arr] };
    updateUser(updated);
  };

  // ✅ Password change
  const changePassword = ({ oldPw, newPw }) => {
    if (user.password !== oldPw) throw new Error("Old password incorrect");
    updateUser({ ...user, password: newPw });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
        updateUser,
        addAddress,
        deleteAddress,
        editAddress,
        setDefaultAddress,
        changePassword,
        addOrder, 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
