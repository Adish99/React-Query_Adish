import { NavLink, useParams } from "react-router-dom";
import { getIndiPosts } from "../../api/api";
import { useQuery } from "@tanstack/react-query";

export const IndiviPosts=()=>{

    const {id}=useParams();

     const {data,isLoading,error,isError}=useQuery({
        queryKey:["post",id], //This works like a useState
        queryFn:()=>getIndiPosts(id),   //This works like a useEffect
    });

    if (isLoading) return <p>Loading...</p>;
 if (isError) return <p>Error: {error?.message || "Something went wrong!"}</p>;
 

    return(
        <>
        <h1>Hello post number {id}</h1>
        <section className="section-accordion">
        <div>
                    <p>_id:{data.id}</p>
              <p>Title:{data.title}</p>
              <p>Body:{data.body}</p>
        </div>
        </section>
        <NavLink to={"/rq"}>
        <button>Go Back</button>
        </NavLink>
        </>
    )
}