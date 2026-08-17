import { createSlice } from '@reduxjs/toolkit';
import { globalStateInterface } from '../interfaces/interfaces';

const initialState: globalStateInterface = {
  counter: 0,
  open: false,
};

const globalSlice = createSlice({
  name: 'globalSlice',

  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    increment: state => {
      state.counter += 1;
    },
    decrement: state => {
      state.counter -= 1;
    },
    openTicketPopover: state => {
      state.open = true;
    },
    closeTicketPopover: state => {
      state.open = false;
    },
    toggleTicketPopover: state => {
      state.open = !state.open;
    },
  },
});

export const { increment, decrement, openTicketPopover, closeTicketPopover, toggleTicketPopover } =
  globalSlice.actions;

export default globalSlice.reducer;
