// import React, { use, useEffect, useState } from "react";
// import { Link, NavLink } from "react-router";
// import { AuthContext } from "../provider/AuthContext";
// import { GiWaveSurfer } from "react-icons/gi";
// import { showSuccessToast } from "@/Utilities/Toasterror";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Button } from "@/components/ui/button";
// import { LogOut, User, Package, Settings, Heart } from "lucide-react";

// const Navbar = () => {
//   const { user, logOut, loading } = use(AuthContext);
//   const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

//   const handleToggle = (e) => {
//     const selectedTheme = e.target.checked ? "dark" : "light";
//     setTheme(selectedTheme);
//   };

//   useEffect(() => {
//     localStorage.setItem("theme", theme);
//     const html = document.documentElement;
//     html.setAttribute("data-theme", theme);
//     if (theme === "dark") {
//       html.classList.add("dark");
//     } else {
//       html.classList.remove("dark");
//     }
//   }, [theme]);

//   const handleLogOut = () => {
//     logOut()
//       .then(() => {
//         showSuccessToast("You Logged Out successfully");
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   };

//   // Navigation links
//   const navLinks = (
//     <>
//       <NavLink
//         to="/"
//         className={({ isActive }) =>
//           `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
//             isActive
//               ? "border-primary font-semibold text-primary"
//               : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
//           }`
//         }
//       >
//         <li>Home</li>
//       </NavLink>
//       <NavLink
//         to="/allpackages"
//         className={({ isActive }) =>
//           `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
//             isActive
//               ? "border-primary font-semibold text-primary"
//               : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
//           }`
//         }
//       >
//         <li>All Packages</li>
//       </NavLink>
//       {user && (
//         <NavLink
//           to="/mybookings"
//           className={({ isActive }) =>
//             `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
//               isActive
//                 ? "border-primary font-semibold text-primary"
//                 : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
//             }`
//           }
//         >
//           <li>My Bookings</li>
//         </NavLink>
//       )}
//       <NavLink
//         to="/about"
//         className={({ isActive }) =>
//           `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
//             isActive
//               ? "border-primary font-semibold text-primary"
//               : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
//           }`
//         }
//       >
//         <li>About Us</li>
//       </NavLink>
//       <NavLink
//         to="/wishlist"
//         className={({ isActive }) =>
//           `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
//             isActive
//               ? "border-primary font-semibold text-primary"
//               : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
//           }`
//         }
//       >
//         <li >
//           Wishlist
//         </li>
//       </NavLink>
//     </>
//   );

//   return (
//     <div className="max-w-[75%] pt-3.5 navbar w-full sm:w-[95%] lg:w-[93%] mx-auto mb-2 sticky ">
//       <div className="flex flex-row justify-between items-center w-full">
//         {/* Mobile menu button */}
//         <div className="xl:hidden">
//           <div className="dropdown">
//             <div tabIndex={0} role="button" className="btn btn-ghost xl:hidden">
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 className="h-5 w-5 sm:w-8 sm:h-8"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h8m-8 6h16"
//                 />
//               </svg>
//             </div>
//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content rounded-box z-50 mt-3 w-52 p-2 shadow-xl bg-card border border-border"
//             >
//               {navLinks}
//               {user && (
//                 <>
//                   <NavLink
//                     to="/addpackages"
//                     className={({ isActive }) =>
//                       `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
//                         isActive
//                           ? "border-primary font-semibold text-primary"
//                           : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
//                       }`
//                     }
//                   >
//                     <li>Add Package</li>
//                   </NavLink>
//                   <NavLink
//                     to="/manage-packages"
//                     className={({ isActive }) =>
//                       `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
//                         isActive
//                           ? "border-primary font-semibold text-primary"
//                           : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
//                       }`
//                     }
//                   >
//                     <li>Manage Package</li>
//                   </NavLink>
//                 </>
//               )}
//             </ul>
//           </div>
//         </div>

//         {/* Logo & Title */}
//         <div className="flex gap-1 justify-center items-center sm:gap-2 lg:gap-3 xl:gap-5">
//           <GiWaveSurfer size={30} className="text-primary" />
//           <Link
//             to="/"
//             className="font-extrabold text-lg sm:text-2xl cursor-pointer text-foreground hover:text-primary transition-colors"
//           >
//             TripBuzz
//           </Link>
//         </div>

//         {/* Desktop Navigation Links */}
//         <div className="hidden xl:flex">
//           <ul className="menu menu-horizontal px-1 font-medium text-lg">
//             {navLinks}
//           </ul>
//         </div>

//         {/* Right Side - Theme Toggle & User Area */}
//         <div className="flex flex-row items-center gap-3 sm:gap-4 lg:gap-5">
//           {/* Theme Toggle */}
//           <label className="swap swap-rotate">
//             <input
//               type="checkbox"
//               className="theme-controller"
//               checked={theme === "dark"}
//               onChange={handleToggle}
//             />
//             {/* Sun icon (light mode) */}
//             <svg
//               className="swap-off h-6 w-6 sm:h-7 sm:w-7 fill-current text-foreground/70 hover:text-foreground"
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 24 24"
//             >
//               <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
//             </svg>
//             {/* Moon icon (dark mode) */}
//             <svg
//               className="swap-on h-6 w-6 sm:h-7 sm:w-7 fill-current text-foreground/70 hover:text-foreground"
//               xmlns="http://www.w3.org/2000/svg"
//               viewBox="0 0 24 24"
//             >
//               <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
//             </svg>
//           </label>

//           {loading ? (
//             <div className="h-8 sm:h-10 w-24 flex justify-center items-center">
//               <span className="loading loading-spinner loading-sm"></span>
//             </div>
//           ) : user ? (
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   className="relative h-10 w-10 rounded-full p-0"
//                 >
//                   <img
//                     src={
//                       user.photoURL ||
//                       "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
//                     }
//                     alt="Profile"
//                     className="h-10 w-10 rounded-full object-cover border-2 border-border hover:border-primary transition-colors"
//                   />
//                 </Button>
//               </DropdownMenuTrigger>
//               <DropdownMenuContent
//                 className="w-56 bg-card border-border"
//                 align="end"
//                 forceMount
//               >
//                 <DropdownMenuLabel className="font-normal">
//                   <div className="flex flex-col space-y-1">
//                     <p className="text-sm font-medium leading-none">
//                       {user.displayName || "User"}
//                     </p>
//                     <p className="text-xs leading-none text-muted-foreground">
//                       {user.email}
//                     </p>
//                   </div>
//                 </DropdownMenuLabel>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem asChild>
//                   <Link
//                     to="/addpackages"
//                     className="cursor-pointer flex items-center"
//                   >
//                     <Package className="mr-2 h-4 w-4" />
//                     <span>Add Package</span>
//                   </Link>
//                 </DropdownMenuItem>
//                 <DropdownMenuItem asChild>
//                   <Link
//                     to="/manage-packages"
//                     className="cursor-pointer flex items-center"
//                   >
//                     <Settings className="mr-2 h-4 w-4" />
//                     <span>Manage Packages</span>
//                   </Link>
//                 </DropdownMenuItem>
//                 <DropdownMenuSeparator />
//                 <DropdownMenuItem
//                   onClick={handleLogOut}
//                   className="cursor-pointer text-destructive focus:text-destructive"
//                 >
//                   <LogOut className="mr-2 h-4 w-4" />
//                   <span>Log out</span>
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           ) : (
//             <div className="flex items-center gap-2">
//               <Link to="/auth/login">
//                 <Button
//                   variant="default"
//                   size="sm"
//                   className="bg-primary hover:bg-primary/90"
//                 >
//                   Login
//                 </Button>
//               </Link>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

"use client";
import React, { use, useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { AuthContext } from "../provider/AuthContext";
import { GiWaveSurfer } from "react-icons/gi";
import { showSuccessToast } from "@/Utilities/Toasterror";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { LogOut, User, Package, Settings, Heart } from "lucide-react";

const Navbar = () => {
  const { user, logOut, loading } = use(AuthContext);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  const handleToggle = (e) => {
    const selectedTheme = e.target.checked ? "dark" : "light";
    setTheme(selectedTheme);
  };

  useEffect(() => {
    localStorage.setItem("theme", theme);
    const html = document.documentElement;
    html.setAttribute("data-theme", theme);
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [theme]);

  const handleLogOut = () => {
    logOut()
      .then(() => {
        showSuccessToast("You Logged Out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Navigation links
  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
            isActive
              ? "border-primary font-semibold text-primary"
              : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
          }`
        }
      >
        <li>Home</li>
      </NavLink>
      <NavLink
        to="/allpackages"
        className={({ isActive }) =>
          `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
            isActive
              ? "border-primary font-semibold text-primary"
              : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
          }`
        }
      >
        <li>All Packages</li>
      </NavLink>
      {user && (
        <NavLink
          to="/mybookings"
          className={({ isActive }) =>
            `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
              isActive
                ? "border-primary font-semibold text-primary"
                : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
            }`
          }
        >
          <li>My Bookings</li>
        </NavLink>
      )}
      <NavLink
        to="/about"
        className={({ isActive }) =>
          `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
            isActive
              ? "border-primary font-semibold text-primary"
              : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
          }`
        }
      >
        <li>About Us</li>
      </NavLink>
      <NavLink
        to="/wishlist"
        className={({ isActive }) =>
          `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
            isActive
              ? "border-primary font-semibold text-primary"
              : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
          }`
        }
      >
        <li >
          Wishlist
        </li>
      </NavLink>
    </>
  );

  return (
    <div className=" sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-[75%] mx-auto pt-3.5 navbar w-full sm:w-[95%] lg:w-[93%]  mb-2">
        <div className="flex flex-row justify-between items-center w-full">
          {/* Mobile menu button */}
          <div className="xl:hidden">
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn btn-ghost xl:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 sm:w-8 sm:h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content rounded-box z-50 mt-3 w-52 p-2 shadow-xl bg-card border border-border"
              >
                {navLinks}
                {user && (
                  <>
                    <NavLink
                      to="/addpackages"
                      className={({ isActive }) =>
                        `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
                          isActive
                            ? "border-primary font-semibold text-primary"
                            : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
                        }`
                      }
                    >
                      <li>Add Package</li>
                    </NavLink>
                    <NavLink
                      to="/manage-packages"
                      className={({ isActive }) =>
                        `m-2 p-2 rounded-sm rounded-b-none border-b-2 transition-colors duration-200 ${
                          isActive
                            ? "border-primary font-semibold text-primary"
                            : "border-transparent hover:bg-accent/20 hover:border-accent text-foreground/80 hover:text-foreground"
                        }`
                      }
                    >
                      <li>Manage Package</li>
                    </NavLink>
                  </>
                )}
              </ul>
            </div>
          </div>

          {/* Logo & Title */}
          <div className="flex gap-1 justify-center items-center sm:gap-2 lg:gap-3 xl:gap-5">
            <GiWaveSurfer size={30} className="text-primary" />
            <Link
              to="/"
              className="font-extrabold text-lg sm:text-2xl cursor-pointer text-foreground hover:text-primary transition-colors"
            >
              TripBuzz
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex">
            <ul className="menu menu-horizontal px-1 font-medium text-lg">
              {navLinks}
            </ul>
          </div>

          {/* Right Side - Theme Toggle & User Area */}
          <div className="flex flex-row items-center gap-3 sm:gap-4 lg:gap-5">
            {/* Theme Toggle */}
            <label className="swap swap-rotate">
              <input
                type="checkbox"
                className="theme-controller"
                checked={theme === "dark"}
                onChange={handleToggle}
              />
              {/* Sun icon (light mode) */}
              <svg
                className="swap-off h-6 w-6 sm:h-7 sm:w-7 fill-current text-foreground/70 hover:text-foreground"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
              </svg>
              {/* Moon icon (dark mode) */}
              <svg
                className="swap-on h-6 w-6 sm:h-7 sm:w-7 fill-current text-foreground/70 hover:text-foreground"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
              </svg>
            </label>

            {loading ? (
              <div className="h-8 sm:h-10 w-24 flex justify-center items-center">
                <span className="loading loading-spinner loading-sm"></span>
              </div>
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-10 w-10 rounded-full p-0"
                  >
                    <img
                      src={
                        user.photoURL ||
                        "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                      }
                      alt="Profile"
                      className="h-10 w-10 rounded-full object-cover border-2 border-border hover:border-primary transition-colors"
                    />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-56 bg-card border-border"
                  align="end"
                  forceMount
                >
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.displayName || "User"}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link
                      to="/addpackages"
                      className="cursor-pointer flex items-center"
                    >
                      <Package className="mr-2 h-4 w-4" />
                      <span>Add Package</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      to="/manage-packages"
                      className="cursor-pointer flex items-center"
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Manage Packages</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={handleLogOut}
                    className="cursor-pointer text-destructive focus:text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth/login">
                  <Button
                    variant="default"
                    size="sm"
                    className="bg-primary hover:bg-primary/90"
                  >
                    Login
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
