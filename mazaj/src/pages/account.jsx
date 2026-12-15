import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function resolveAccountImg(src, fallback = "/img/about.png") {
  const raw = src || fallback;
  if (raw.startsWith("http") || raw.startsWith("data:")) {
    return raw;
  }
  const withLeadingSlash = raw.startsWith("/") ? raw : `/${raw}`;
  const fixedFolder = withLeadingSlash.startsWith("/image/")
    ? withLeadingSlash.replace(/^\/image\//, "/img/")
    : withLeadingSlash;
  return encodeURI(fixedFolder);
}

export default function Account({ orders }) {
  const { user, logout } = useAuth();
  const [showTracking, setShowTracking] = useState(false);

  const displayName = user?.name || "Clara Vance";
  const displayEmail = user?.email || "clara.vance@example.com";
  const avatarSrc = resolveAccountImg(
    user?.avatar || user?.photoURL || user?.image || "/img/clara.png",
    "/img/about.png",
  );

  const defaultOrders = [
    {
      id: "#HC-4092",
      date: "Oct 18",
      status: "In Transit",
      name: "Sienna Pour-Over Set",
      details: "Qty: 1 • 118.00 ₪",
      image: "/img/Sienna .png",
    },
    {
      id: "#HC-3910",
      date: "Sep 04",
      status: "Delivered",
      name: "Oatmeal Stoneware Plates",
      details: "Set of 4 • 164.00 ₪",
      image: "/img/Stoneware .png",
    },
    {
      id: "#HC-3744",
      date: "Jul 22",
      status: "Delivered",
      name: "Cedar & Fig Vessel Candle",
      details: "Qty: 2 • 76.00 ₪",
      image: "/img/candle2.png",
    },
  ];

  const activeOrders = orders || defaultOrders;

  return (
    <main className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 overflow-x-hidden">
      <div className="flex flex-col mb-8 sm:mb-10 min-w-0">
        <p className="text-[#A23E18] text-xs sm:text-[16px] font-medium">
          COLLECTOR PORTAL &amp; STUDIO
        </p>
        <p className="font-bold text-2xl sm:text-3xl md:text-[36px] font-serif text-[#2C1E16] mt-1">
          Hearth &amp; Clay Sanctuary
        </p>
        <p className="text-xs sm:text-sm md:text-base text-[#7A6B63] mt-1.5 max-w-2xl leading-relaxed">
          Manage your small-batch ceramic acquisitions, explore our kiln-firing
          heritage, or consult our studio care guides.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-[30px] mb-10 sm:mb-12 items-stretch">
        <div className="flex flex-col w-full lg:w-[40%] bg-[#FCEEE8] rounded-xl justify-between p-4 sm:p-6 md:p-[40px] gap-6 sm:gap-[30px] min-w-0">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-[15px] w-full items-start min-w-0">
            <img
              src={avatarSrc}
              alt={displayName}
              onError={function (e) {
                if (e.currentTarget.dataset.fallbackApplied) return;
                e.currentTarget.dataset.fallbackApplied = "1";
                e.currentTarget.src = resolveAccountImg("/img/about.png");
              }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover shrink-0 bg-[#F3E9DD]"
            />
            <div className="flex flex-col w-full min-w-0">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <p className="text-[#2D5A3C] font-medium text-xs sm:text-[15px]">
                  PATRON SINCE 2023
                </p>
                <p className="bg-[#D9E6C3] text-xs rounded-full px-2.5 py-0.5 shrink-0">
                  Kiln Club
                </p>
              </div>
              <p className="text-[#2C1E16] font-bold font-serif text-xl sm:text-[25px] mt-1 break-words">
                {displayName}
              </p>
              <p className="text-[#7A6B63] text-xs sm:text-sm break-all">
                {displayEmail}
              </p>

              {user && (
                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                  <span className="text-[#2D5A3C] font-medium">
                    Active session
                  </span>
                  <button
                    type="button"
                    onClick={logout}
                    className="text-[#A23E18] underline font-medium hover:text-[#803015] cursor-pointer"
                  >
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 rounded-xl bg-white gap-3 sm:gap-[20px] p-4 sm:p-[20px]">
            <div className="min-w-0">
              <p className="font-serif text-xl sm:text-[24px] font-bold text-[#A23E18]">
                14
              </p>
              <p className="text-[#6E5D55] text-xs sm:text-[15px]">Pieces</p>
            </div>
            <div className="min-w-0">
              <p className="font-serif text-xl sm:text-[24px] font-bold text-[#2C1E16]">
                2
              </p>
              <p className="text-[#6E5D55] text-xs sm:text-[15px]">
                In Transit
              </p>
            </div>
            <div className="min-w-0">
              <p className="font-serif text-xl sm:text-[24px] font-bold text-[#4A6B53]">
                380
              </p>
              <p className="text-[#6E5D55] text-xs sm:text-[15px]">Clay Pts</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col w-full lg:w-[60%] bg-[#FCE6DC] rounded-xl p-4 sm:p-6 md:p-[40px] gap-6 sm:gap-[30px] justify-between min-w-0">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div className="flex flex-col min-w-0">
              <p className="text-[#A23E18] font-medium text-xs sm:text-[15px]">
                ACTIVE SHIPMENT • #HC-4092
              </p>
              <p className="text-[#231710] font-bold font-serif text-xl sm:text-[25px] mt-0.5">
                Sienna Speckled Pour-Over Set
              </p>
            </div>
            <p className="rounded-full bg-[#FAD2C3] font-medium text-xs sm:text-[14px] px-3 py-1.5 shrink-0">
              🚚 Out for Delivery
            </p>
          </div>

          <div>
            <div className="rounded-full bg-[#ECD2C6] w-full h-[10px] overflow-hidden">
              <div className="rounded-full bg-[#A23E18] h-[10px] w-[80%]"></div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[#4A3B32] text-xs sm:text-sm mt-2.5">
              <div>Kiln Fired</div>
              <div>Glaze Inspected</div>
              <div>Packed in Straw</div>
              <div className="text-[#A23E18] font-medium">Arriving Today</div>
            </div>
          </div>

          <div className="flex flex-col rounded-xl bg-white px-4 sm:px-[22px] py-3.5 sm:py-[18px] gap-2">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div className="text-[#4A3B32] text-sm sm:text-[16px] min-w-0">
                🍃 Carbon-neutral studio courier • Portland, OR
              </div>
              <button
                type="button"
                onClick={function () {
                  setShowTracking(!showTracking);
                }}
                className="text-[#A23E18] font-medium text-sm sm:text-[16px] hover:underline cursor-pointer shrink-0"
              >
                {showTracking ? "Hide Tracking" : "Track Package"}
              </button>
            </div>

            {showTracking === true && (
              <p className="text-[#6E5D55] text-xs sm:text-[15px] pt-2 border-t border-[#F6E6DF] break-words">
                Tracking ID:{" "}
                <span className="font-bold text-[#2C1E16]">TRK-88412</span> •
                Out with local courier, estimated arrival before 6:00 PM today.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1.5 mb-6">
        <p className="font-bold font-serif text-2xl sm:text-[30px] text-[#2C1E16]">
          Recent Order History
        </p>
        <p className="text-[#6E5D55] text-xs sm:text-sm">
          {activeOrders.length} Recent Acquisitions
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-[25px]">
        {activeOrders.map(function (order) {
          const orderImgSrc = resolveAccountImg(order.image, "/img/about.png");

          return (
            <div
              key={order.id}
              className="flex flex-col rounded-xl bg-[#FCEEE8] p-4 sm:p-6 md:p-[30px] gap-4 sm:gap-[20px] w-full min-w-0"
            >
              <div className="flex flex-wrap justify-between items-center gap-2">
                <p className="text-[#6E5D55] text-xs sm:text-sm font-medium">
                  {order.id} • {order.date}
                </p>
                <p
                  className={
                    (order.status === "In Transit"
                      ? "text-[#A23E18] bg-[#FAD2C3]"
                      : "text-[#2D5A3C] bg-[#D9E6C3]") +
                    " text-xs rounded-full px-2.5 py-1 font-medium shrink-0"
                  }
                >
                  {order.status}
                </p>
              </div>
              <div className="flex gap-3 sm:gap-[15px] items-center min-w-0">
                <img
                  src={orderImgSrc}
                  alt={order.name}
                  onError={function (e) {
                    if (e.currentTarget.dataset.fallbackApplied) return;
                    e.currentTarget.dataset.fallbackApplied = "1";
                    e.currentTarget.src = resolveAccountImg("/img/about.png");
                  }}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 bg-[#F3E9DD]"
                />
                <div className="flex flex-col min-w-0">
                  <p className="text-[#2C1E16] text-sm sm:text-[16px] font-bold">
                    {order.name}
                  </p>
                  <p className="text-[#6E5D55] text-xs sm:text-sm">
                    {order.details}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
