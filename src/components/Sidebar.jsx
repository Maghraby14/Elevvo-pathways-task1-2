import { Menu, X } from "lucide-react";

export default function Sidebar({ collapsed, setCollapsed }) {
  return (
    <div
      className={`h-screen bg-black/80 text-white flex flex-col transition-all duration-300  ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="p-4 hover:bg-yellow-500/20 flex items-center justify-center"
      >
        {collapsed ? <Menu size={24} /> : <X size={24} />}
      </button>

      {/* Content */}
      {!collapsed && (
        <div className="flex flex-col items-center p-6">
          <div className="flex flex-col items-center">
            <img src="./src/assets/1.png" alt=""  width={30} height={30}/>
          <h2 className="text-2xl font-bold mb-6">Nile Bites</h2>
          </div>
          
          <nav className="flex flex-col gap-4 w-full">
            <a href="/" className="hover:text-yellow-400">Home</a>
            <a href="/menu" className="hover:text-yellow-400">Menu</a>
            <a href="#" className="hover:text-yellow-400">About Us</a>
            <a href="/contact" className="hover:text-yellow-400">Contact</a>
          </nav>
        </div>
      )}
    </div>
  );
}
