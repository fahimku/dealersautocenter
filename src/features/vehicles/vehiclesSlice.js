import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const API_URL = 'https://fakestoreapi.com/products'

export const fetchVehicles = createAsyncThunk('vehicles/fetchVehicles', async () => {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error('Failed to fetch vehicles from API.')
  }

  const data = await response.json()

  return data.map((item) => ({
    id: item.id,
    name: item.title,
    image: item.image,
    price: Number(item.price),
    category: item.category,
    description: item.description,
    rating: item?.rating?.rate ?? 0,
  }))
})

const vehiclesSlice = createSlice({
  name: 'vehicles',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchVehicles.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchVehicles.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchVehicles.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message || 'Unable to load vehicles.'
      })
  },
})

export default vehiclesSlice.reducer
