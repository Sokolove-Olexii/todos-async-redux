import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: "all",
  search: "",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setStatusFilter: (state, action) => {
      state.status = action.payload;
    },
    setSearchFilter: (state, action) => {
      state.search = action.payload;
    },
  },
});

export const { setSearchFilter, setStatusFilter } = filtersSlice.actions;

export default filtersSlice.reducer;
