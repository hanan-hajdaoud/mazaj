import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* مكان الهيدر لما يجهز من الفريق */}
      {/* <Header /> */}

      <main className="flex-1">
        <Outlet />
      </main>

      {/* مكان الفوتر لما يجهز من الفريق */}
      {/* <Footer /> */}
    </div>
  );
}