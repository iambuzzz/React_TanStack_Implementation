import { useQuery } from "@tanstack/react-query";
import { NavLink, useParams } from "react-router-dom";
import { fetchInvPost } from "../API/api";
import { Spinner } from "@/components/ui/spinner";

export const FetchIndv = () => {
    const { id } = useParams();

    const { data, isPending, isError, error } = useQuery({
        queryKey: ["post", id], // useState
        queryFn: () => fetchInvPost(id), // useEffect
    });

    // Conditional rendering based on loading, error, and posts data
    if (isPending)
        return (
            <div className="flex flex-col items-center justify-center gap-6 mb-6">
                <Spinner className="size-16 text-white text-4xl" />
                <p className="text-4xl font-bold">Loading...</p>
            </div>
        );
    if (isError)
        return <p> Error: {error.message || "Something went wrong!"}</p>;

    return (
        <div className="section-accordion">
            <h1>Post ID Number - {id}</h1>
            <div>
                <p>ID: {data.id}</p>
                <p>Title: {data.title}</p>
                <p>Body: {data.body}</p>
            </div>
            <NavLink to="/rq">
                <button>Go Back</button>
            </NavLink>
        </div>
    );
};
