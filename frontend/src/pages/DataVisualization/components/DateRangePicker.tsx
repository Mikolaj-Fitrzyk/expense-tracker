import { Button, Box, Typography } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import { useState, useEffect } from 'react';

interface DateRangePickerProps {
  startDate: string;
  endDate: string;
  onDateChange: (startDate: string, endDate: string) => void;
  isLoading: boolean;
}

const DateRangePicker = ({ startDate, endDate, onDateChange, isLoading }: DateRangePickerProps) => {
  // Local state to track selected dates before submission
  const [localStartDate, setLocalStartDate] = useState(startDate);
  const [localEndDate, setLocalEndDate] = useState(endDate);
  
  // Update local state when props change (for initial load)
  useEffect(() => {
    setLocalStartDate(startDate);
    setLocalEndDate(endDate);
  }, [startDate, endDate]);
  
  // Convert string dates to dayjs objects for the pickers
  const startDateObj = dayjs(localStartDate);
  const endDateObj = dayjs(localEndDate);
  
  // Handlers for date changes - only update local state
  const handleStartDateChange = (date: any) => {
    if (date) {
      setLocalStartDate(date.format('YYYY-MM-DD'));
    }
  };
  
  const handleEndDateChange = (date: any) => {
    if (date) {
      setLocalEndDate(date.format('YYYY-MM-DD'));
    }
  };
  
  // Only trigger parent update when button is clicked
  const handleUpdate = () => {
    onDateChange(localStartDate, localEndDate);
  };
  
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box>
        <Typography variant="h6" gutterBottom>
          Date Range
        </Typography>
        <Grid container spacing={3} alignItems="center">
          <Grid size={{xs: 12, sm: 5, md: 4}}>
            <DatePicker
              label="From"
              value={startDateObj}
              onChange={handleStartDateChange}
              disabled={isLoading}
              slotProps={{ 
                textField: { 
                  fullWidth: true,
                  margin: "normal"
                } 
              }}
            />
          </Grid>
          <Grid size={{xs: 12, sm: 5, md: 4}}>
            <DatePicker
              label="To"
              value={endDateObj}
              onChange={handleEndDateChange}
              disabled={isLoading}
              slotProps={{ 
                textField: { 
                  fullWidth: true,
                  margin: "normal"
                } 
              }}
            />
          </Grid>
          <Grid size={{xs: 12, sm: 2, md: 4}}>
            <Button
              variant="contained"
              onClick={handleUpdate}
              disabled={isLoading}
              fullWidth
              sx={{ 
                height: '56px',
                mt: 1
              }}
            >
              {isLoading ? 'Loading...' : 'Update'}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </LocalizationProvider>
  );
};

export default DateRangePicker; 