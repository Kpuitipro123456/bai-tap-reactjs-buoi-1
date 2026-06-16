import { useState } from "react";

export default function State () {
  /**
   * Count hiện tại có giá trị mặc định là 0
   * setCount là hàm để cập nhật lại giá trị mới cho count
   */
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>Number: {count}</p>
      <button
        onClick={handleIncrement}
        type="button"
        className="text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
      >
        Increment
      </button>
    </div>
  );
}
