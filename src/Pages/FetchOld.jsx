import axios from "axios";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
// import { fetchPosts } from "../API/api";
import { Spinner } from "@/components/ui/spinner";
import { fetchPosts } from "../API/api";

const FetchOld = () => {
    // States for loading, error, and posts data
    const [posts, setPosts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isError, setIsError] = useState(false);
    const [errormsg, setErrormsg] = useState("");

    // Fetch posts data function
    const getPostsData = async () => {
        try {
            setIsLoading(true);
            const res = await fetchPosts();
            setPosts(res); // Set the fetched posts data
        } catch (error) {
            console.error(error);
            setErrormsg(error.message);
            console.log(error.message);
            setIsError(true); // Set error state
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        getPostsData();
    }, []);

    // Conditional rendering based on loading, error, and posts data
    if (isLoading)
        return (
            <div className="flex flex-col items-center justify-center gap-6 mb-6">
                <Spinner className="size-16 text-white text-4xl" />
                <p className="text-4xl font-bold">Loading...</p>
            </div>
        );
    if (isError)
        return (
            <p className="text-white">
                Error : {errormsg || "Something went wrong!"}
            </p>
        );

    return (
        <div>
            <ul className="section-accordion">
                {posts?.map((curElem) => {
                    const { id, title, body } = curElem;
                    return (
                        <li key={id}>
                            <p>{title}</p>
                            <p>{body}</p>
                            <div className="flex mt-4 items-center justify-center">
                                <Button>Click me</Button>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

export default FetchOld;
