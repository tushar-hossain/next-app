import React from "react";

const DasboardLayout = ({ children }) => {
  return (
    <div className="grid grid-cols-12 gap-2 w-full">
      {/* nav content */}
      <div className="col-span-3 border">
        <nav>
          <ul>users list</ul>
        </nav>
      </div>

      {/* dashboard content */}
      <div className="col-span-9 border"> {children}</div>
    </div>
  );
};

export default DasboardLayout;
