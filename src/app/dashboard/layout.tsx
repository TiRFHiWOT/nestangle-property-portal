import { Sidebar } from "@/components/dashboard/Sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Mock user data - in a real app this might come from a context or auth provider
  const user = {
    propertyName: "The Domain at Mueller",
    userName: "Marcus Rivera",
    userRole: "Leasing Agent"
  };

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex font-outfit text-secondary antialiased">
      {/* Sidebar - Fixed */}
      <Sidebar 
        propertyName={user.propertyName}
        userName={user.userName}
        userRole={user.userRole}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-[280px]">
        <DashboardHeader 
          propertyName={user.propertyName}
          userName={user.userName}
          userRole={user.userRole}
        />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
