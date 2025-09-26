import { createSlice } from "@reduxjs/toolkit";
 
const ToggelSlice=createSlice(
  {
    name:"toggel",
    initialState:{searchTo:false,
                   langs:[],
                 searchText:null,
                  },
    reducers:{
      addToggelBar:(state,action)=>{
        state.searchTo=(!action.payload)
      },
      addLanguage:(state,action)=>{
        state.langs=action.payload
      },
       addSearch:(state,action)=>{
        state.searchText=action.payload
      }
    }
  }
)
export const {addToggelBar,addLanguage,addSearch}=ToggelSlice.actions
export default ToggelSlice.reducer