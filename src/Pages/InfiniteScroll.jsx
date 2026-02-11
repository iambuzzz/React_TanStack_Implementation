import { keepPreviousData, useInfiniteQuery } from "@tanstack/react-query";
import { fetchUsers } from "../API/api";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const InfiniteScroll = () => {
    const {
        data,
        hasNextPage,
        fetchNextPage,
        status,
        isFetchingNextPage,
        error,
    } = useInfiniteQuery({
        queryKey: ["users"],
        queryFn: fetchUsers,
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
            const lastUser = lastPage[lastPage.length - 1];
            return lastUser ? lastUser.id : undefined;
        },
        retry: 0,
        staleTime: 30000,
    });

    // const handleScroll = () => {
    //     const bottom =
    //         window.innerHeight + window.scrollY >=
    //         document.documentElement.scrollHeight - 10;
    //     if (bottom && hasNextPage && !isFetchingNextPage) {
    //         console.log("Fetching next page...");
    //         fetchNextPage();
    //     }
    // };
    // useEffect(() => {
    //     window.addEventListener("scroll", handleScroll);
    //     return () => window.removeEventListener("scroll", handleScroll);
    // }, [hasNextPage]);

    const { ref, inView } = useInView({
        threshold: 1,
    });

    useEffect(() => {
        // !isFetchingNextPage check karna bahut zaroori hai loop rokne ke liye
        if (inView && hasNextPage && !isFetchingNextPage) {
            fetchNextPage();
        }
    }, [inView, fetchNextPage, hasNextPage, isFetchingNextPage]);

    if (status === "pending")
        return (
            <div className="flex h-screen items-center justify-center bg-[#020817]">
                <Spinner className="size-12 text-white" />
            </div>
        );

    if (status === "error" && !data)
        return (
            <div className="flex h-screen items-center justify-center bg-[#020817]">
                <p className="text-red-500 font-bold text-xl">
                    Error: {error.message}
                </p>
            </div>
        );

    return (
        <div className="min-h-screen bg-[#020817] text-white py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <header className="mb-12 text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
                        GitHub <span className="text-blue-500">Explorers</span>
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Discover users from around the world. Infinite scrolling
                        enabled.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data?.pages?.map((page, i) => (
                        <div key={i} className="contents">
                            {page.map((user) => (
                                <Card
                                    key={user.id}
                                    className="group relative overflow-hidden border border-slate-800 bg-[#0f172a] hover:bg-[#1e293b] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                                >
                                    <CardContent className="px-6 flex flex-col items-center text-center">
                                        <div className="relative mb-4">
                                            <div className="absolute inset-0 bg-blue-600 blur-2xl opacity-0 group-hover:opacity-20 transition-opacity rounded-full" />

                                            <Avatar className="h-24 w-24 border-4 border-[#020817] shadow-lg z-10">
                                                <AvatarImage
                                                    src={user.avatar_url}
                                                    alt={user.login}
                                                />
                                                <AvatarFallback className="bg-slate-800 text-2xl font-bold text-slate-400">
                                                    {user.login[0].toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span
                                                className="absolute bottom-1 right-1 h-5 w-5 rounded-full bg-emerald-500 border-4 border-[#0f172a] z-20"
                                                title="Active"
                                            />
                                        </div>

                                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors tracking-wide">
                                            {user.login}
                                        </h3>

                                        <div className="flex items-center gap-2 mb-6">
                                            <Badge
                                                variant="secondary"
                                                className="h-12 w-20 text-lg bg-slate-800 text-slate-300 hover:bg-slate-700"
                                            >
                                                ID: {user.id}
                                            </Badge>
                                            <Badge
                                                variant="outline"
                                                className="h-12 w-20 text-lg border-blue-900/50 text-blue-400 bg-blue-950/30"
                                            >
                                                User
                                            </Badge>
                                        </div>

                                        <a
                                            href={user.html_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="w-full py-2 px-4 rounded-lg bg-blue-800 text-white text-sm hover:bg-blue-700 en-200 transition-colors flex items-center justify-center gap-2 mt-4"
                                        >
                                            View Profile
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M15 3h6v6" />
                                                <path d="M10 14 21 3" />
                                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                            </svg>
                                        </a>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    ))}
                </div>

                <div
                    ref={ref}
                    className="mt-16 flex flex-col items-center justify-center gap-4"
                >
                    {status === "error" && (
                        <div className="flex items-center gap-3 px-6 py-4 rounded-xl bg-red-950/50 border border-red-900 text-red-400 animate-in fade-in">
                            <p className="font-semibold">
                                ⚠️ API Limit Reached (403)
                            </p>
                        </div>
                    )}

                    {isFetchingNextPage && (
                        <div className="flex flex-col items-center gap-3 text-slate-400 animate-pulse">
                            <Spinner className="h-8 w-8 text-blue-500" />
                            <p className="text-sm font-medium tracking-widest uppercase">
                                Loading...
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InfiniteScroll;
