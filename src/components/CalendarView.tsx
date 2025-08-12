import React, { useCallback } from "react";
import {
  Calendar,
  dayjsLocalizer,
  Views,
  type SlotInfo,
  type View,
} from "react-big-calendar";
import dayjs from "dayjs";

import { useAppDispatch, useAppSelector } from "../store/hooks";
import { dateKey } from "../utils/common";
import {
  selectDate,
  setCalendarView,
  setCurrentDate,
  type CalendarEvent,
} from "../store/calendarSlice";

import "react-big-calendar/lib/css/react-big-calendar.css";
import { EventModal } from "./EventModal";

const localizer = dayjsLocalizer(dayjs);

export function CalendarView() {
  const dispatch = useAppDispatch();
  const { events, calendarView, currentDate } = useAppSelector(
    (state) => state.calendar
  );

  const handleSelectSlot = useCallback(
    (slotInfo: SlotInfo) => {
      const key = dateKey(slotInfo.start as Date);
      dispatch(selectDate(key));
    },
    [dispatch]
  );

  const handleSelectEvent = useCallback(
    (event: CalendarEvent) => {
      const key = dateKey(event.start as Date);
      dispatch(selectDate(key));
    },
    [dispatch]
  );

  const handleViewChange = useCallback(
    (view: View) => {
      dispatch(setCalendarView(view as "month" | "week" | "day"));
    },
    [dispatch]
  );

  const eventStyleGetter = useCallback((_: CalendarEvent) => {
    return {
      style: {
        backgroundColor: "#3B82F6",
        borderRadius: "8px",
        opacity: 0.8,
        border: "none",
        color: "white",
        fontSize: "12px",
        padding: "2px 4px",
      },
    };
  }, []);

   const handleNavigate = useCallback(
    (newDate: Date) => {
      dispatch(setCurrentDate(newDate));
    },
    [dispatch]
  );

  return (
    <div className="calendar-wrap">
      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        views={[Views.MONTH, Views.WEEK, Views.DAY]}
        defaultView={Views.MONTH}
        date={currentDate}
        onNavigate={handleNavigate}
        view={calendarView}
        onView={handleViewChange}
        selectable
        showMultiDayTimes
        popup
        onSelectSlot={handleSelectSlot}
        onSelectEvent={handleSelectEvent}
        eventPropGetter={eventStyleGetter}
        style={{ height: "600px" }}
        className="rbc-theme"
      />
      <EventModal/>
    </div>
  );
}
