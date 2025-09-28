import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: { modalOpen: false, selectedTokenId: null as string | null },
  reducers: {
    openModal(state, action) { state.modalOpen = true; state.selectedTokenId = action.payload },
    closeModal(state) { state.modalOpen = false; state.selectedTokenId = null }
  }
})

export const { openModal, closeModal } = uiSlice.actions
export default uiSlice.reducer
