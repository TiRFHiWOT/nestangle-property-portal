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
    <div className="min-h-screen bg-[#F8F9FC] font-outfit text-secondary antialiased">
      {/* Sidebar - Fixed positioned in Sidebar.tsx */}
      <Sidebar 
        propertyName={user.propertyName}
        userName={user.userName}
        userRole={user.userRole}
      />

      {/* Main Content Area - Shifted to avoid Sidebar fixed overlay */}
      <div className="flex flex-col pl-[330px] w-full">
        <DashboardHeader 
          propertyName={user.propertyName}
          userName={user.userName}
          userRole={user.userRole}
        />
        <main className="flex-1 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
