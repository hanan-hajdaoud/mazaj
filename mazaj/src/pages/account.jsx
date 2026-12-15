import { useState } from "react";
import { Link } from "react-router-dom";

export default function Account({ orders }) {
  const [showTracking, setShowTracking] = useState(false);

  const defaultOrders = [
    {
      id: "#HC-4092",
      date: "Oct 18",
      status: "In Transit",
      name: "Sienna Pour-Over Set",
      details: "Qty: 1 • 118.00 ₪",
      image: "/image/Sienna .png",
    },
    {
      id: "#HC-3910",
      date: "Sep 04",
      status: "Delivered",
      name: "Oatmeal Stoneware Plates",
      details: "Set of 4 • 164.00 ₪",
      image: "/image/Stoneware .png",
    },
    {
      id: "#HC-3744",
      date: "Jul 22",
      status: "Delivered",
      name: "Cedar & Fig Vessel Candle",
      details: "Qty: 2 • 76.00 ₪",
      image: "/image/candle2.png",
    },
  ];

  const activeOrders = orders || defaultOrders;

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex justify-between items-center mb-6">
        <Link
          to="/checkout"
          className="text-sm text-[#2C1E16] hover:text-[#A23E18]"
        >
          ← Checkout
        </Link>
        <Link
          to="/wishlist"
          className="text-sm text-[#2C1E16] hover:text-[#A23E18]"
        >
          Wishlist →
        </Link>
      </div>

      <div className="flex flex-col mb-10">
        <p className="text-[#A23E18] text-[16px] font-medium">
          COLLECTOR PORTAL & STUDIO
        </p>
        <p className="font-bold text-[36px] font-serif text-[#2C1E16]">
          Hearth & Clay Sanctuary
        </p>
        <p className="text-[#7A6B63]">
          Manage your small-batch ceramic acquisitions, explore our kiln-firing{" "}
          <br />
          heritage, or consult our studio care guides.
        </p>
      </div>

      <div className="flex gap-[30px] mb-12">
        <div className="flex flex-col w-[40%] bg-[#FCEEE8] rounded-xl justify-between p-[40px] gap-[30px]">
          <div className="flex gap-[15px] w-full">
            <img
              src="/image/clara.png"
              alt="clara vance"
              className="w-20 h-20 rounded-full object-cover"
            />
            <div className="flex flex-col w-full">
              <div className="flex justify-between items-center">
                <p className="text-[#2D5A3C] font-medium text-[18px]">
                  PATRON SINCE 2023
                </p>
                <p className="bg-[#D9E6C3] rounded-full px-[7px] py-[3px]">
                  Kiln Club
                </p>
              </div>
              <p className="text-[#2C1E16] font-bold font-serif text-[25px]">
                Clara Vance
              </p>
              <p className="text-[#7A6B63]">clara.vance@example.com</p>
            </div>
          </div>

          <div className="flex rounded-xl bg-white justify-start gap-[50px] p-[20px]">
            <div>
              <p className="font-serif text-[24px] font-bold text-[#A23E18]">
                14
              </p>
              <p className="text-[#6E5D55] text-[15px]">Pieces</p>
            </div>
            <div>
              <p className="font-serif text-[24px] font-bold text-[#2C1E16]">
                2
              </p>
              <p className="text-[#6E5D55] text-[15px]">In Transit</p>
            </div>
            <div>
              <p className="font-serif text-[24px] font-bold text-[#4A6B53]">
                380
              </p>
              <p className="text-[#6E5D55] text-[15px]">Clay Pts</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-[60%] bg-[#FCE6DC] rounded-xl p-[40px] gap-[30px]">
          <div className="flex justify-between items-center">
            <div className="flex flex-col">
              <p className="text-[#A23E18] font-medium text-[16px]">
                ACTIVE SHIPMENT • #HC-4092
              </p>
              <p className="text-[#231710] font-bold font-serif text-[25px]">
                Sienna Speckled Pour-Over Set
              </p>
            </div>
            <p className="rounded-full bg-[#FAD2C3] font-medium text-[15px] px-[12px] py-[7px]">
              🚚 Out for Delivery
            </p>
          </div>

          <div>
            <div className="rounded-full bg-[#ECD2C6] w-full h-[10px]">
              <div className="rounded-full bg-[#A23E18] h-[10px] w-[80%]"></div>
            </div>

            <div className="flex justify-between text-[#4A3B32] mt-[8px]">
              <div>Kiln Fired</div>
              <div>Glaze Inspected</div>
              <div>Packed in Straw</div>
              <div className="text-[#A23E18]">Arriving Today</div>
            </div>
          </div>

          <div className="flex flex-col rounded-xl bg-white px-[22px] py-[18px] gap-2">
            <div className="flex justify-between items-center">
              <div className="text-[#4A3B32] text-[18px]">
                🍃 Carbon-neutral studio courier • Portland, OR
              </div>
              <button
                onClick={function () {
                  setShowTracking(!showTracking);
                }}
                className="text-[#A23E18] font-medium text-[20px] hover:underline cursor-pointer"
              >
                {showTracking ? "Hide Tracking" : "Track Package"}
              </button>
            </div>

            {showTracking === true && (
              <p className="text-[#6E5D55] text-[15px] pt-2 border-t border-[#F6E6DF]">
                Tracking ID:
                <span className="font-bold text-[#2C1E16]">TRK-88412</span> •
                Out with local courier, estimated arrival before 6:00 PM today.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-6">
        <p className="font-bold font-serif text-[30px] text-[#2C1E16]">
          Recent Order History
        </p>
        <p className="text-[#6E5D55]">
          {activeOrders.length} Recent Acquisitions
        </p>
      </div>

      <div className="flex justify-between gap-[25px]">
        {activeOrders.map(function (order) {
          return (
            <div
              key={order.id}
              className="flex flex-col rounded-xl bg-[#FCEEE8] p-[30px] gap-[20px] w-1/3"
            >
              <div className="flex justify-between items-center">
                <p className="text-[#6E5D55] font-medium">
                  {order.id} • {order.date}
                </p>
                <p
                  className={
                    order.status === "In Transit"
                      ? "text-[#A23E18] bg-[#FAD2C3] rounded-full px-[10px] py-[3px] font-medium"
                      : "text-[#2D5A3C] bg-[#D9E6C3] rounded-full px-[10px] py-[3px] font-medium"
                  }
                >
                  {order.status}
                </p>
              </div>
              <div className="flex gap-[15px] items-center">
                <img
                  src={order.image}
                  alt={order.name}
                  className="w-20 h-20 rounded-xl object-cover"
                />
                <div className="flex flex-col">
                  <p className="text-[#2C1E16] text-[16px] font-bold">
                    {order.name}
                  </p>
                  <p className="text-[#6E5D55]">{order.details}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
