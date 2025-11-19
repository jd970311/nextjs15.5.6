import { auth } from "@/auth"
import { redirect } from 'next/navigation'
const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
   const session = await auth()
  if (!session?.user) { 
    return redirect('/')
  }
  return <div>{children}</div>;
};
export default DashboardLayout;
