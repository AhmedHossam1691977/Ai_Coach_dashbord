import Sidebar from "../../components/sidebar.jsx";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen font-sans bg-gray-50 text-gray-900">
      {/* Sidebar Component */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 lg:pl-64">
        <main className="p-4 md:p-8 pt-24 lg:pt-8 w-full max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}