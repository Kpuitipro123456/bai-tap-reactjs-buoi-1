import React from "react";

export default function () {
  const renderLogin = () => {
    return;
  };

  const renderLogout = () => {
    return;
  };
  return (
    <div>
      <div>
        <h1>Vui lòng đăng nhập</h1>
        <button
          type="button"
          className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Login
        </button>
      </div>

      <div>
        <h1>Hello User</h1>
        <button
          type="button"
          className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
