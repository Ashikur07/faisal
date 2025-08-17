import { Outlet } from "react-router-dom";

const Root = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#0f0f1e]">
      {/* === Animated Gradient Circles === */}
      
      {/* Top Area: 3 Circles */}
      <div className="absolute top-[-30px] left-[-30px] w-[350px] h-[350px] 
        bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 
        rounded-full mix-blend-screen filter blur-[150px] opacity-30 
        animate-spin-slow"></div>

      <div className="absolute top-10 right-10 w-[250px] h-[250px] 
        bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 
        rounded-full mix-blend-screen filter blur-[120px] opacity-25 
        animate-pulse-slow"></div>

      <div className="absolute top-[-10px] left-[40%] w-[300px] h-[300px] 
        bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 
        rounded-full mix-blend-screen filter blur-[140px] opacity-20 
        animate-spin-reverse"></div>

      {/* Middle Area: Many Circles */}
      <div className="absolute top-[35%] left-[10%] w-[400px] h-[400px] 
        bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 
        rounded-full mix-blend-screen filter blur-[180px] opacity-25 
        animate-pulse-slow"></div>

      <div className="absolute top-[50%] right-[5%] w-[300px] h-[300px] 
        bg-gradient-to-r from-green-300 via-teal-300 to-blue-300 
        rounded-full mix-blend-screen filter blur-[150px] opacity-20 
        animate-spin-slow"></div>
      
      <div className="absolute top-[60%] left-[25%] w-[200px] h-[200px] 
        bg-gradient-to-r from-yellow-300 via-orange-300 to-pink-300 
        rounded-full mix-blend-screen filter blur-[100px] opacity-25 
        animate-spin-reverse"></div>

      <div className="absolute top-[45%] left-[50%] w-[350px] h-[350px] 
        bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-300 
        rounded-full mix-blend-screen filter blur-[170px] opacity-30 
        animate-pulse-slow"></div>

      <div className="absolute top-[20%] right-[30%] w-[250px] h-[250px] 
        bg-gradient-to-r from-rose-300 via-pink-300 to-orange-300 
        rounded-full mix-blend-screen filter blur-[130px] opacity-35 
        animate-spin-slow"></div>

      {/* Bottom Area: 3 Circles */}
      <div className="absolute bottom-10 left-[5%] w-[450px] h-[450px] 
        bg-gradient-to-r from-green-300 via-teal-300 to-blue-300 
        rounded-full mix-blend-screen filter blur-[200px] opacity-20 
        animate-spin-slow"></div>

      <div className="absolute bottom-[-50px] right-[-50px] w-[550px] h-[550px] 
        bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300 
        rounded-full mix-blend-screen filter blur-[220px] opacity-15 
        animate-spin-reverse"></div>

      <div className="absolute bottom-[20%] left-[40%] w-[350px] h-[350px] 
        bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-300 
        rounded-full mix-blend-screen filter blur-[180px] opacity-30 
        animate-pulse-slow"></div>

      {/* === Main Content === */}
      <div className="relative z-10">
        <Outlet />
      </div>
    </div>
  );
};

export default Root;