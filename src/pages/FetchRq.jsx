import { NavLink } from "react-router-dom";
import { createPost, deletePost, getPosts, updatePost } from "../api/api";
import {keepPreviousData, useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import { useState } from "react";

export const FetchRq=()=>{
    const [pgnbr,setPgNbr]=useState(0);
    const [postData,setPostData]=useState({
        title:"",
        body:""
    });

    const handleInput=(event)=>{
        const {name,value}=event.target;
        setPostData((prev)=>(
            { ...prev,[name]:value}
    ))
    }

    const queryClient=useQueryClient();
    const {data,isLoading,error,isError}=useQuery({
        queryKey:["adish",pgnbr], //This works like a useState
        queryFn:()=>getPosts(pgnbr),   //This works like a useEffect
        placeholderData:keepPreviousData
    });

    // Delete operation by useMutation hook
 const deleteMutation=useMutation({
    mutationFn:(id)=>deletePost(id),
    onSuccess:(data,id)=>{
        queryClient.setQueryData(["adish",pgnbr],(currElem)=>{
            return currElem.filter((currPost)=>currPost.id!==id)
        })
    }
 })

 //Update operation by useMutation Hook
  const updateMutation=useMutation({
    mutationFn:(id)=>updatePost(id),
    onSuccess:(data,id)=>{
        console.log(data.data.title);
        queryClient.setQueryData(["adish",pgnbr],(apiData)=>{
            return apiData.map((currElem)=>{
                return currElem.id===id?{...currElem,title:data.data.title}:currElem;
            })
        })
    }
 })

 //Create Posts

 const createMutation=useMutation({
    mutationFn:(newPost)=>createPost(newPost),
    onSuccess:(data)=>{
        queryClient.setQueryData(["adish",pgnbr],(oldData)=>
        [...oldData,data.data]
    );
    setPostData({title:"",body:""});
    }
 })
 const handleAddPost=(event)=>{
event.preventDefault();
if(!postData.title.trim() || !postData.body.trim()){
    alert("Please fill in the input boxes first!");
    return;
}
createMutation.mutate(postData)
console.log(postData);
 }

    if (isLoading) return <p>Loading...</p>;
 if (isError) return <p>Error: {error?.message || "Something went wrong!"}</p>;

    return(
        <>
        <div className="postBox">
            <input type="text" placeholder="post your Title" name="title" value={postData.title} onChange={handleInput} />
            <input type="text" placeholder="post your Body" name="body" value={postData.body} onChange={handleInput} />
            <button onClick={handleAddPost} >Add</button>
        </div>
<ul className="section-accordion">
    {
        data.map((currPost)=>{
            return(
                <li key={currPost.id}>
                     <NavLink  to={`${currPost.id}`}>
                    <p>_id:{currPost.id}</p>
              <p>Title:{currPost.title}</p>
              <p>Body:{currPost.body}</p>
               </NavLink>
               <button onClick={()=>deleteMutation.mutate(currPost.id)}>Delete</button>
               <button onClick={()=>updateMutation.mutate(currPost.id)}>Update</button>
                </li>
            )
        })
    }
</ul>

<div className="pagination-box">
    <button disabled={pgnbr<=1} onClick={()=>setPgNbr((prev)=>prev-3)}>Previous</button>
    <h2 className="pg">{pgnbr/3+1}</h2>
    <button onClick={()=>setPgNbr((prev)=>prev+3)}>Next</button>
</div>
        </>
    )
}