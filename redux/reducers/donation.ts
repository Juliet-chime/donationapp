import {createSlice} from '@reduxjs/toolkit';
import { donationList } from '../../data/donationList';

const initialState = {
    items:donationList,
    selectedDonationId: null,
    selectedDonationInformation: null,
}


const Donations = createSlice({
  name: 'donations',
  initialState: initialState,
  reducers: {
    resetDonations: () => {
      return initialState;
    },
    updateSelectedDonationId: (state, action) => {
      state.selectedDonationId = action.payload;
      state.selectedDonationInformation = state.items.find(
        item => item.donationItemId === action.payload,
      );
    },
  },
});
export const {resetDonations, updateSelectedDonationId} = Donations.actions;
export default Donations.reducer;