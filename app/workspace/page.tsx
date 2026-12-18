import WorkspaceClient from "@/components/WorkspaceClient";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import React from "react";


interface WorkspacePageProps {
searchParams: Promise<{ prompt?: string; id?: string }>;
}

const WorkspacePage = async ({ searchParams }: WorkspacePageProps) =>{
    const { userId } = await auth();
    if (!userId) redirect("/");


const { prompt, id } = await searchParams;

return <WorkspaceClient
        initialPrompt={prompt ?? null}
        userCredits={10} // placeholder until DB read in Step B
        userId={userId}
        userPlan="free"  // placeholder until DB read in Step B
        />
};

export default WorkspacePage;
