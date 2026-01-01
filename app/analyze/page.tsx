import AnalyzeContent from "@/components/AnalyzeContent";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";


export default function AnalyzePage() {
  const user = getAuthUser();

  if (!user) {
    redirect("/login");
  }
  
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <AnalyzeContent userId={user.userId}/>
    </Suspense>
  );
}
