import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
    keepPreviousData,
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import { deletePost, fetchPosts, updatePost } from "../API/api";
import { Spinner } from "@/components/ui/spinner";
import { Link } from "react-router-dom";
const FetchRQ = () => {
    const [pageNumber, setPageNumber] = useState(0);
    const queryClient = useQueryClient();

    const { data, isPending, isError, error, isLoading } = useQuery({
        queryKey: ["posts", pageNumber], // useState
        queryFn: () => fetchPosts(pageNumber), // useEffect
        // placeholderData: keepPreviousData,
        retry: 0,
        gcTime: 30000,
        staleTime: 50000,
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => deletePost(id),
        onSuccess: (data, id) => {
            queryClient.setQueryData(["posts", pageNumber], (curElem) => {
                return curElem?.filter((post) => post.id !== id);
            });
        },
    });

    const updateMutation = useMutation({
        mutationFn: (id) => updatePost(id),
        onSuccess: (apiData, postId) => {
            console.log(apiData, postId);

            queryClient.setQueryData(["posts", pageNumber], (postsData) => {
                return postsData?.map((curPost) => {
                    return curPost.id === postId
                        ? { ...curPost, title: apiData.data.title }
                        : curPost;
                });
            });
        },
    });

    if (isLoading)
        return (
            <div className="flex flex-col items-center justify-center gap-6 mb-6">
                <Spinner className="size-16 text-white text-4xl" />
                <p className="text-4xl font-bold">Loading...</p>
            </div>
        );
    if (isError)
        return <p>Error : {error.message || "Something went wrong!"}</p>;

    return (
        <div>
            <ul className="section-accordion">
                {data?.map((curElem) => {
                    const { id, title, body } = curElem;
                    return (
                        <li key={id}>
                            <p>{id}</p>
                            <p>{title}</p>
                            <p>{body}</p>
                            <div className="flex mt-4 items-center justify-between">
                                <div>
                                    <Link to={`/rq/${id}`}>
                                        <Button>Open</Button>
                                    </Link>
                                </div>
                                <div className="flex gap-4">
                                    <Button
                                        onClick={() =>
                                            deleteMutation.mutate(id)
                                        }
                                    >
                                        Delete
                                    </Button>
                                    <Button
                                        onClick={() =>
                                            updateMutation.mutate(id)
                                        }
                                    >
                                        Update
                                    </Button>
                                </div>
                            </div>
                        </li>
                    );
                })}
            </ul>
            <div className="flex items-center justify-center my-8 gap-5">
                    <Button
                        disabled={pageNumber === 0 ? true : false}
                        onClick={() => setPageNumber((prev) => prev - 5)}
                    >
                        {`<`}
                    </Button>
                <p>{pageNumber / 5 + 1}</p>
                <Button onClick={() => setPageNumber((prev) => prev + 5)}>
                    {`>`}
                </Button>
            </div>
        </div>
    );
};

export default FetchRQ;
