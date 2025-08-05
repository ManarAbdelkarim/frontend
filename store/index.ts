import { configureStore } from '@reduxjs/toolkit';
import servicesReducer from './slices/servicesSlice';
import appointmentsReducer from './slices/appointmentsSlice';
import staffReducer from './slices/staffSlice';
import authReducer from './slices/authSlice';

export const store = configureStore({
    reducer: {
        services: servicesReducer,
        appointments: appointmentsReducer,
        staff: staffReducer,
        auth: authReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
