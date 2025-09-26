import { createSlice } from "@reduxjs/toolkit";

 const moviesSlice=createSlice({
name:"movies",
initialState: {listAllMovies:[],
  listAllTailior:null,
  listPopular:null,
  listOfUpcomming:null
},
reducers:{
  addMovies:(state,action)=>{
    // return action.payload
    state.listAllMovies.push(action.payload)
 
  },
  removeMovies:(state,action)=>{
    state.listAllMovies =[]
  // state.listAllMovies=action.payload =reture null
  },addTralior:(state,action)=>{
    state.listAllTailior=action.payload
  },addOfPopuler:(state,action)=>{
    state.listPopular=action.payload
  },
  addupcomingMovies:(state,action)=>{
    state.listOfUpcomming=action.payload
  }
}
})

export const {addMovies,removeMovies,addTralior,addOfPopuler,addupcomingMovies}=moviesSlice.actions
export default moviesSlice.reducer