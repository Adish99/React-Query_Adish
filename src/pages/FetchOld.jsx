import { useEffect, useState } from "react"
import { getPosts } from "../api/api";

export const FetchOld=()=>{
     const [posts,setPosts]=useState([]);

    const postsData=async()=>{
        try{
            const res=await getPosts();
           if(res.status===200){
            setPosts(res.data);
           }
            console.log(res.data);
        }catch(error){
            console.log(error);
        }
    }
    useEffect(()=>{
postsData();
    },[]);
    return(
        <>
<ul className="section-accordion">
    {
        posts.map((currPost)=>{
            return(
                <li key={currPost.id}>
              <p>Title:{currPost.title}</p>
              <p>Body:{currPost.body}</p>
                </li>
            )
        })
    }
</ul>
        </>
    )
}