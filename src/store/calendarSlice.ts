import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { generateSample, dateKey } from "../utils/common";

export type DayDatum = { category: string; value: number };
export type DayData = DayDatum[];
export type CalendarEvent = { start: Date; end: Date; title: string };

interface CalendarState {
  events: CalendarEvent[];
  dataByDate: Record<string, DayData>;
  selectedDate: string | null;
  calendarView: "month" | "week" | "day";
  modalOpen: boolean;
  message: string | null;
}

const sample = generateSample();

const initialState: CalendarState = {
  events: sample.events,
  dataByDate: sample.dataByDate,
  selectedDate: null,
  calendarView: "month",
  modalOpen: false,
  message: null,
};

const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    selectDate(state, action: PayloadAction<string>) {
      const key = action.payload;
      state.selectedDate = key;
      const hasData =
        !!state.dataByDate[key] && state.dataByDate[key].length > 0;
      state.modalOpen = hasData;
      state.message = hasData ? null : "No data found for the selected date.";
    },
    setCalendarView: (
      state,
      action: PayloadAction<"month" | "week" | "day">
    ) => {
      state.calendarView = action.payload;
    },
    closeModal(state) {
      state.modalOpen = false;
    },
    setMessage(state, action: PayloadAction<string | null>) {
      state.message = action.payload;
    },
  },
});

export const { selectDate, setCalendarView, closeModal, setMessage } =
  calendarSlice.actions;
export default calendarSlice.reducer;
