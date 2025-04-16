import { createSlice } from '@reduxjs/toolkit';
type intialStateType = {
  selectedProperty: {propertyName: string; propertyID: string} | null;
  propertyListing:{propertyName:string,propertyID:string}[] | []
};

const intialState: intialStateType = {
  selectedProperty: null,
  propertyListing:[]
};

const foodSlice = createSlice({
  name: 'foodSlice',
  initialState: intialState,
  reducers: {
    setSelectedProperty: (state, action) => {
      state.selectedProperty = action.payload;
    },
    setPropertyList: (state, action) => {
      console.log("inside setpropertylist",JSON.stringify(action?.payload));
      
        if(state.selectedProperty)
        {
            state.selectedProperty = state.selectedProperty
        }
        else
        {
            state.selectedProperty = action?.payload?.[0]
        }
        state.propertyListing = action.payload;
      },
  },
});

export const { setSelectedProperty ,setPropertyList} = foodSlice.actions;
export default foodSlice.reducer; 
