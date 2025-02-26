import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { AppState, AppThunk } from '../store'
import { dashboard } from './api'

export interface State {
    dashboard: any;
}

const initialState: State = {
    dashboard: {},
}

export const fetchDashboard = createAsyncThunk(
    'app/fetchDashboard',
    async () => {
        const response = await dashboard()
        return response
    }
)


export const reducerSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        clearDashboardData: (state: any, action: PayloadAction<any>) => {
            for (const [key, value] of Object.entries(initialState)) {
                state[key] = value
            }
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchDashboard.fulfilled, (state, action) => {
                // state.dashboard = action.payload?.content[0] || {}
            })
    },
})

export const { clearDashboardData } = reducerSlice.actions

export const selectDashboard = (state: AppState) => state.dashboard?.dashboard

export default reducerSlice.reducer