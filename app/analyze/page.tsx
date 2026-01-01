import AnalyzeContent from "@/components/AnalyzeContent";
import { getAuthUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Suspense } from "react";

export default async function AnalyzePage() {
  const user = await getAuthUser();

  if (!user) {
    redirect("/login");
  }
  
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F7EFE7] flex items-center justify-center">
          <div className="text-[#1B3A4B] font-bold">Loading Analysis...</div>
        </div>
      }
    >
      <AnalyzeContent userId={user.userId}/>
    </Suspense>
  );
}