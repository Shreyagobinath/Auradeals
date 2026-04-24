import React from "react";
import { useNavigate } from "react-router-dom";

function CategoryBar({
  categoryData,
  setSelectedCategory,
  setSelectedSubCategory,
})
 {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-wrap gap-20 px-6 py-1 bg-pink-500">

      {Object.keys(categoryData).map((cat) => (
        <div key={cat} className="relative group">

          {/* CATEGORY BUTTON */}
          <button
            onClick={() => {
              setSelectedCategory(cat);
              setSelectedSubCategory("All");
                navigate("/category");
            }}
            className="font-semibold relative z-50 text-white"
          >
            {cat}
          </button>

          {/* DROPDOWN */}
          <div className="absolute top-6 left-0 bg-pink-600 shadow-lg px-5 py-1 z-40 hidden group-hover:flex gap-6 whitespace-nowrap rounded">

            {categoryData[cat].map((sub) => (
              <span
                key={sub}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedSubCategory(sub);
                    navigate("/category");
                }}
                className="cursor-pointer hover:text-gray-300 text-white"
              >
                {sub}
              </span>
            ))}

          </div>

        </div>
      ))}

    </div>
  );
}

export default CategoryBar;