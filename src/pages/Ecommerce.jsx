import React from "react";
import { BsCurrencyDollar } from "react-icons/bs";
import { GoDotFill } from "react-icons/go";
import { Stacked, Button, SparkLine } from "../components";
import { earningData, SparklineAreaData } from "../data/dummy";
import { useStateContext } from "../contexts/ContextProvider";

const Ecommerce = () => {
  const { currentColor } = useStateContext();
  return (
    <div className="md:mt-12 mt-20">
      {/* Top Picture and Earnings */}
      <div className="flex flex-wrap lg:flex-nowrap justify-center ">
        <div className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg h-44 w-full rounded-xl lg:w-80 p-8 pt-9 m-3 bg-hero-pattern bg-no-repeat bg-cover bg-center">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 font-bold">Earnings</p>
              <p className="text-2xl">$64,234,345</p>
            </div>
          </div>
          <div className="mt-6">
            <Button
              color="white"
              bgColor={currentColor}
              text="Download"
              borderRadius="10px"
            />
          </div>
        </div>
        <div className="m-3 flex flex-wrap justify-center items-center gap-2">
          {earningData.map((item) => (
            <div
              key={item.title}
              className="bg-white dark:text-gray-200 dark:bg-secondary-dark-bg md:w-56 p-4 pt-9 rounded-2xl shadow-md"
            >
              <button
                type="button"
                style={{ color: item.iconColor, backgroundColor: item.iconBg }}
                className="text-2xl opacity-0.9 rounded-full p-4 hover:drop-shadow-xl"
              >
                {item.icon}
              </button>
              <p className="mt-3">
                <span className="text-lg font-semibold">${item.amount}</span>
                <span
                  className={`text-sm font-semibold text-${item.pcColor} ml-2`}
                >
                  {item.percentage}
                </span>
              </p>
              <p className="text-sm text-gray-400 mt-1">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Revenue Update section and Charts */}
      <div className="flex gap-10 flex-wrap justify-center">
        <div className="bg-white dark:bg-secondary-dark-bg dark:text-gray-200 m-3 rounded-2xl md:w-780 p-4 shadow-xl">
          {/* Revenue update */}
          <div className="flex justify-between items-center">
            <p className="font-semibold text-xl">Revenue Updates</p>
            <div className="flex items-center gap-4">
              <p className="flex text-gray-600 gap-2 items-center flex-row">
                <span>
                  <GoDotFill />
                </span>
                <span>Expense</span>
              </p>
              <p className="flex text-green-400 gap-2 items-center flex-row">
                <span>
                  <GoDotFill />
                </span>
                <span>Budget</span>
              </p>
            </div>
          </div>
          <div className="mt-10 flex gap-10 flex-wrap justify-center">
            {/* Line graph and Rxpemses nad Budget */}
            <div className="border-r-1 border-color pr-10 m-4 ">
              <div>
                <p className="">
                  <span className="text-2xl font-semibold">$64,234</span>
                  <span className="p-1 hover:drop-shadow-md bg-green-400 text-white rounded-full ml-2 text-xs cursor-pointer">
                    20%
                  </span>
                </p>
                <p className="text-gray-400">Budget</p>
              </div>

              <div className="mt-5">
                <p className="">
                  <span className="text-2xl font-semibold">$64,234</span>
                </p>
                <p className="text-gray-400">Expense</p>
              </div>
              {/* Line Graph and Button */}
              <div className="mt-5">
                <SparkLine
                  currentColor={currentColor}
                  color={currentColor}
                  type="Line"
                  height="80px"
                  width="250px"
                  data={SparklineAreaData}
                  id="line-sparkline"
                />
                <div className="mt-10">
                  <Button
                    color="white"
                    bgColor={currentColor}
                    text="Download Report"
                    borderRadius="10px"
                  />
                </div>
              </div>
            </div>
            {/* Bar Chart */}
            <div>
              <Stacked width="320px" height="350px" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ecommerce;
