import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

export default function Profile() {
  const { user, updateUser, addAddress, editAddress, deleteAddress, setDefaultAddress, changePassword } = useAuth();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [editingIndex, setEditingIndex] = useState(null);
  const [pw, setPw] = useState({ oldPw: "", newPw: "" });

  const [address, setAddress] = useState({
    fullName: user.name,
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: ""
  });

  // ✅ Update profile
  const handleSaveProfile = () => {
    updateUser({ ...user, name, email });
    toast.success("Profile updated!");
  };

  // ✅ Add / Update address
  const handleSaveAddress = () => {
    if (!address.fullName || !address.phone || !address.address || !address.city) {
      toast.error("Please fill all address fields");
      return;
    }

    if (editingIndex !== null) {
      editAddress(editingIndex, address);
      toast.success("Address updated!");
      setEditingIndex(null);
    } else {
      addAddress(address);
      toast.success("Address added!");
    }

    setAddress({
      fullName: user.name,
      phone: "",
      address: "",
      city: "",
      state: "",
      postalCode: "",
    });
  };

  // ✅ Change password
  const handlePasswordChange = () => {
    try {
      changePassword(pw);
      toast.success("Password changed!");
      setPw({ oldPw: "", newPw: "" });
    } catch (e) {
      toast.error(e.message);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h2 className="text-2xl font-bold">My Account</h2>

      {/* ✅ Profile Section */}
      <div className="bg-white p-4 shadow rounded-lg">
        <h3 className="font-semibold mb-2">Profile Info</h3>
        <input className="border p-2 w-full mb-2 rounded" value={name} onChange={(e) => setName(e.target.value)} />
        <input className="border p-2 w-full mb-2 rounded" value={email} onChange={(e) => setEmail(e.target.value)} />

        <button onClick={handleSaveProfile} className="bg-black text-white w-full p-2 rounded">Save</button>
      </div>

      {/* ✅ Address Section */}
      <div className="bg-white p-4 shadow rounded-lg">
        <h3 className="font-semibold mb-2">{editingIndex !== null ? "Edit Address" : "Add New Address"}</h3>

        {["fullName", "phone", "address", "city", "state", "postalCode"].map((field) => (
          <input
            key={field}
            placeholder={field}
            className="border p-2 w-full mb-2 rounded"
            value={address[field]}
            onChange={(e) => setAddress({ ...address, [field]: e.target.value })}
          />
        ))}

        <button onClick={handleSaveAddress} className="bg-black text-white w-full p-2 rounded">
          {editingIndex !== null ? "Update Address" : "Save Address"}
        </button>

        <h3 className="mt-4 font-semibold">Saved Addresses</h3>

        {user.addresses?.length === 0 && (
          <p className="text-gray-500 text-sm">No saved addresses</p>
        )}

        {user.addresses?.map((a, i) => (
          <div key={i} className="border p-3 rounded-lg mt-2 flex justify-between">
            <div>
              <b>{a.fullName}</b> ({a.phone})  
              <div>{a.address}, {a.city}, {a.state}-{a.postalCode}</div>
              {i === 0 && <span className="text-green-600 font-bold text-sm">Default</span>}
            </div>

            <div className="flex flex-col text-sm gap-1 text-right">
              <button className="text-blue-600" onClick={() => { setEditingIndex(i); setAddress(a); }}>
                Edit
              </button>
              <button className="text-red-600" onClick={() => { deleteAddress(i); toast.error("Address deleted!"); }}>
                Delete
              </button>

              {i !== 0 && (
                <button className="text-green-600" onClick={() => { setDefaultAddress(i); toast.success("Default address set!"); }}>
                  Make Default
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ✅ Password Section */}
      <div className="bg-white p-4 shadow rounded-lg">
        <h3 className="font-semibold mb-2">Change Password</h3>
        <input
          type="password"
          placeholder="Old Password"
          className="border p-2 w-full mb-2 rounded"
          value={pw.oldPw}
          onChange={(e) => setPw({ ...pw, oldPw: e.target.value })}
        />
        <input
          type="password"
          placeholder="New Password"
          className="border p-2 w-full mb-2 rounded"
          value={pw.newPw}
          onChange={(e) => setPw({ ...pw, newPw: e.target.value })}
        />
        <button onClick={handlePasswordChange} className="bg-black text-white w-full p-2 rounded">
          Update Password
        </button>
      </div>
    </div>
  );
}
