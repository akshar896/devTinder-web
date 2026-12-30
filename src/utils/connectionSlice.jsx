import { createSlice } from "@reduxjs/toolkit"
const connectionSlice=createSlice({
    name:"connections",
    initialState:null,
    reducers:{
        addConnections:(state,action)=>{
            return action.payload;
        },
        removeConnections:(state,action)=>{
            const newConnections=state.filter((user)=>user._id!==action.payload);
            return newConnections;
        },
        clearConnections:(state,action)=>{
            return null;
        }
    }
})
export const {addConnections,removeConnections,clearConnections}=connectionSlice.actions;
export default connectionSlice.reducer;
