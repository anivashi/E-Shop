import React, { useState, useEffect, useRef } from "react";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { useAuth } from "../context/AuthContext";
import productsData from "../products.generated.json";

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [focused, setFocused] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);
  const menuRef = useRef(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const products = productsData;

  const suggestions =
    search.trim()
      ? products.filter((p) =>
          p.title.toLowerCase().includes(search.toLowerCase())
        )
      : [];

  // ✅ close menus when clicking outside
  useEffect(() => {
    const close = (e) => {
      if (!searchRef.current?.contains(e.target)) setFocused(false);
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false);
      if (!dropdownRef.current?.contains(e.target)) setAccountOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    navigate(`/shop?search=${search}`);
    setSearch("");
  };

  const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <>
      {/* NAV HEADER */}
      <nav className="bg-blue-600 sticky top-0 z-999 shadow-lg w-full">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 md:px-8 py-3">

          {/* LOGO */}
          <Link to="/" className="text-xl md:text-2xl font-bold text-white">
            E-Mall
          </Link>

          {/* SEARCH (Desktop) */}
          <form
            onSubmit={handleSearchSubmit}
            ref={searchRef}
            className="hidden md:flex flex-1 max-w-2xl mx-6 relative"
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder="Search for products"
              className="w-full p-2 rounded-l-md border-none focus:ring-2 focus:ring-yellow-300 outline-none"
            />
            <button className="bg-yellow-400 px-4 rounded-r-md flex items-center justify-center hover:bg-yellow-500">
              <FaSearch className="text-black" />
            </button>

            {focused && search && (
              <div className="absolute top-11 w-full bg-white shadow-lg rounded-md border max-h-64 overflow-y-auto z-50">
                {suggestions.length ? (
                  suggestions.slice(0, 8).map((item) => (
                    <div
                      key={item.id}
                      className="px-3 py-2 text-sm cursor-pointer hover:bg-gray-200"
                      onMouseDown={() => {
                        navigate(`/shop?search=${item.title}`);
                        setSearch("");
                      }}
                    >
                      {item.title}
                    </div>
                  ))
                ) : (
                  <p className="p-2 text-sm text-gray-500">No results found</p>
                )}
              </div>
            )}
          </form>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-4">

            {/* CART */}
            <Link to="/cart" className="relative text-white text-xl">
              <FaShoppingCart />
              {totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full">
                  {totalQuantity}
                </span>
              )}
            </Link>

            {/* Account Dropdown */}
            <div className="hidden md:block relative" ref={dropdownRef}>
              {user ? (
                <>
                  <button
                    className="text-white font-medium flex items-center"
                    onClick={() => setAccountOpen(!accountOpen)}
                  >
                    Hello, {user?.name?.split(" ")[0] || "User"}
                    <MdKeyboardArrowDown className="ml-1" />
                  </button>

                  {accountOpen && (
                    <div className="absolute right-0 mt-2 bg-white shadow-lg w-56 rounded-md border py-2 z-50">
                      <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100 text-sm">
                        📦 Orders
                      </Link>
                      <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100 text-sm">
                        👤 Profile
                      </Link>
                      <button
                        className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100 text-sm"
                        onClick={logout}
                      >
                        🚪 Logout
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <Link to="/login" className="text-white font-medium">
                  Login
                </Link>
              )}
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              ref={menuRef}
              className="md:hidden text-white text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="md:hidden px-4 pb-3">
          <form
            onSubmit={handleSearchSubmit}
            ref={searchRef}
            className="relative"
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder="Search..."
              className="w-full p-2 rounded-md outline-none"
            />

            {focused && search && (
              <div className="absolute top-10 w-full bg-white shadow-md rounded-md border max-h-64 overflow-y-auto z-50">
                {suggestions.map((item) => (
                  <div
                    key={item.id}
                    onMouseDown={() => {
                      navigate(`/shop?search=${item.title}`);
                      setSearch("");
                    }}
                    className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  >
                    {item.title}
                  </div>
                ))}
              </div>
            )}
          </form>
        </div>
      </nav>

      {/* DESKTOP LINKS BAR */}
      <div className="hidden md:flex bg-white shadow-sm border-b px-8 py-2 gap-8 justify-center text-sm font-medium">
        {menuLinks.map((item) => (
          <Link key={item.path} to={item.path} className="hover:text-blue-600">
            {item.name}
          </Link>
        ))}
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white text-black px-4 pt-2 pb-4 shadow-md space-y-2"
        >
          {menuLinks.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="block py-1"
            >
              {item.name}
            </Link>
          ))}

          {user ? (
            <button
              className="text-red-600"
              onClick={() => {
                logout();
                setMenuOpen(false);
              }}
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="text-blue-600"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </motion.div>
      )}
    </>
  );
}

export default NavBar;
