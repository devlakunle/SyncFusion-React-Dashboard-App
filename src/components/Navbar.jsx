import React, { useEffect } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { FiShoppingCart } from "react-icons/fi";
import { BsChatLeft } from "react-icons/bs";
import { RiNotification3Line } from "react-icons/ri";
import { MdKeyboardArrowDown } from "react-icons/md";
import { TooltipComponent } from "@syncfusion/ej2-react-popups";
import avatar from "../data/avatar.jpg";
import { Chat, Cart, Notification, UserProfile } from ".";
import { useStateContext } from "../contexts/ContextProvider";

const NavButton = ({ title, customFunc, icon, color, dotColor }) => (
  <TooltipComponent content={title} position="BottomCenter">
    <button
      style={{ color: color }}
      className="relative rounded-full p-3 text-2xl hover:bg-light-gray "
      onClick={customFunc}
    >
      <span
        style={{ background: dotColor }}
        className="absolute inline-flex  w-3 h-3 right-2 top-2 rounded-full"
      ></span>
      {icon}
    </button>
  </TooltipComponent>
);

const Navbar = () => {
  const {
    // activeMenu,
    setActiveMenu,
    isClicked,
    handleIsClicked,
    screenSize,
    setScreenSize,
    currentColor,
  } = useStateContext();

  useEffect(() => {
    let timeoutId;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setScreenSize(window.innerWidth), 1000);
    };

    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (screenSize <= 900) {
      setActiveMenu(false);
    } else {
      setActiveMenu(true);
    }
  }, [screenSize]);

  return (
    <div className="flex justify-between p-2 md:ml-6 md:mr-6 relative">
      <NavButton
        title="Menu"
        customFunc={() => {
          setActiveMenu((prev) => !prev);
        }}
        color={currentColor}
        icon={<AiOutlineMenu />}
      />
      <div className="flex items-center justify-between gap-1">
        <NavButton
          title="Cart"
          customFunc={() => {
            handleIsClicked("cart");
          }}
          color={currentColor}
          icon={<FiShoppingCart />}
        />
        <NavButton
          title="Chat"
          customFunc={() => {
            handleIsClicked("chat");
          }}
          color={currentColor}
          dotColor="#03C907"
          icon={<BsChatLeft />}
        />
        <NavButton
          title="Notification"
          customFunc={() => {
            handleIsClicked("notification");
          }}
          color={currentColor}
          dotColor="#03C907"
          icon={<RiNotification3Line />}
        />
        <TooltipComponent content="User Profile" position="BottomCenter">
          <div
            className="flex items-center p-1 gap-1 cursor-pointer"
            onClick={() => handleIsClicked("userProfile")}
          >
            <img
              src={avatar}
              alt="profile_img"
              className="w-9 h-9 rounded-full"
            />
            <p className="text-gray-400 text-14">
              <span className="">Hi</span>{" "}
              <span className="font-bold ml-1">Lakunle</span>
            </p>
            <MdKeyboardArrowDown className="text-gray-400 text-14" />
          </div>
        </TooltipComponent>
      </div>
      {isClicked.chat && <Chat />}
      {isClicked.cart && <Cart />}
      {isClicked.notification && <Notification />}
      {isClicked.userProfile && <UserProfile />}
    </div>
  );
};

export default Navbar;
