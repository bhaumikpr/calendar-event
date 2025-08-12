import React from "react";
import { closeModal } from "../store/calendarSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import BarChart from "../Charts/BarCharts";
import { formatForChartJs } from "../utils/common";

export const EventModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { modalOpen, selectedDate, dataByDate, message } = useAppSelector(
    (s) => s.calendar
  );

  if (!modalOpen || !selectedDate) return null;
  
  const data = dataByDate[selectedDate] || [];

  const handleClose = () => dispatch(closeModal());

  const chartData = formatForChartJs(data);

  const content = message ? (
    <p>{message}</p>
  ) : (
    <div className="chart-wrap">
      <BarChart data={chartData} title="chart" />
    </div>
  );

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>Data — {selectedDate}</h3>
        {content}
        <button className="btn" onClick={handleClose}>
          Close
        </button>
      </div>
    </div>
  );
};
