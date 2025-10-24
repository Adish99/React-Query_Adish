import axios from "axios";

const api=axios.create({
    baseURL:"https://jsonplaceholder.typicode.com"
});
//Fetching or getting data from axios instance
export const getPosts=async(pgnbr)=>{
    const res=await api.get(`/posts?_start=${pgnbr}&_limit=3`);
    return res.data;
}
//Read/Fetch individual data 
export const getIndiPosts=async(id)=>{
    const res=await api.get(`/posts/${id}`);
    return res.data;
}
//Delete data
export const deletePost=(id)=>{
    return api.delete(`/posts/${id}`)
}
//Update data 
export const updatePost=(id)=>{
    return api.patch(`/posts/${id}`,{title:"This is updated post"});
}
//Create data by POST req
export const createPost=(newPost)=>{
    return api.post("/posts",newPost);
}