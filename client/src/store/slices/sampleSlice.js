import { createSlice } from '@reduxjs/toolkit'

const sampleSlice = createSlice({
  name: 'sample',
  initialState: { value: 'Welcome to Wassel' },
  reducers: {
    setValue(state, action) { state.value = action.payload }
  }
})

export const { setValue } = sampleSlice.actions
export default sampleSlice.reducer
