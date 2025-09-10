import React, { useState } from "react";
import styled from "styled-components";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameDay,
} from "date-fns";
const CalendarContainer = styled.div`
  border-radius: 10px;
  padding: 16px 10px 10px 10px;
  width: 367px;
  border: 1px solid #00000040;
  background: #f9f9f9;
  font-family: Arial, sans-serif;
  position: static;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
`;

const MonthButton = styled.button`
  background: none;
  border: none;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  color: #00C29B;

  &:hover {
    color: #3c8c6c;
  }
`;

const MonthTitle = styled.h3`
  font-size: 18px;
  color: #333;
  margin: 0;
`;

const DaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  text-align: center;
`;

const DayName = styled.div`
  font-size: 14px;
  font-weight: bold;
  color: #666;
  text-transform: uppercase;
`;

const Day = styled.div`
  height: 46px;
  width: 42px;
  border: 1px solid #00000040;
  text-align: center;
  padding: 3px 3px;
  border-radius: 5px;
  font-size: 14px;
  cursor: pointer;
  ${""
  }
`;

const ExtraData = styled.div`
  font-size: 12px;
  color: #fff;
  font-weight: bold;
  margin-top: 2px;
  background: black;
`;
const Calendar = ({
  selectedDate,
  onDateClick,
  blockedDates = [],
  dateData = {},
}) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const renderDays = () => {
    const startDate = startOfWeek(startOfMonth(currentMonth));
    const endDate = endOfWeek(endOfMonth(currentMonth));
    const today = new Date();
    const days = [];
    let day = startDate;

    while (day <= endDate) {
      const isCurrentMonth = day.getMonth() === currentMonth.getMonth(); // Check if the day belongs to the current month
      const isBlocked = blockedDates.some((date) => isSameDay(day, date));
      const isCurrent = isSameDay(day, selectedDate);
      const isToday = isSameDay(day, today);
      const dayKey = format(day, "yyyy-MM-dd");
      const extraInfo = dateData[dayKey]; // Fetch extra info for the current date

      days.push(
        isCurrentMonth ? (
          <Day
            key={day}
            isCurrent={isCurrent}
            isBlocked={isBlocked}
            isToday={isToday}
            onClick={() => !isBlocked && onDateClick(day)}
          >
            {format(day, "d")}
            {extraInfo && (
              <ExtraData
                style={
                  {
                  }
                }
              >
                {extraInfo}
              </ExtraData>
            )}
          </Day>
        ) : (
          <Day key={day} style={{ visibility: "hidden" }} /> // Render invisible empty cells for other months
        )
      );
      day = addDays(day, 1);
    }

    return days;
  };

  return (
    <CalendarContainer>
      <Header>
        <MonthButton
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          style={{ color: "black", fontSize: "13px" }}
        >
          ◀
        </MonthButton>
        <MonthTitle>{format(currentMonth, "MMMM yyyy")}</MonthTitle>
        <MonthButton
          onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
          style={{ color: "black", fontSize: "13px" }}
        >
          ▶
        </MonthButton>
      </Header>
      <DaysGrid>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
          <DayName key={day}>{day}</DayName>
        ))}
        {renderDays()}
      </DaysGrid>
    </CalendarContainer>
  );
};

export default Calendar;
