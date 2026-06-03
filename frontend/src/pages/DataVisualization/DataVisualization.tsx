import React from 'react';
import { observer } from 'mobx-react';
import { Box, Paper, Tab, Tabs, Typography, Alert, CircularProgress } from '@mui/material';
import { DataVisualizationStore } from './data_visualization_presenter';
import { messages } from './data_visualization_messages';
import SummaryCards from './components/SummaryCards';
import PieChartView from './components/PieChartView';
import TreemapView from './components/TreemapView';
import DateRangePicker from './components/DateRangePicker';
import TransactionsTable from './components/TransactionsTable';
import { TabPanel, a11yProps } from '../../components/TabPanel';

/**
 * Loading Indicator component
 */
const LoadingIndicator = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 4 }}>
    <CircularProgress />
    <Typography variant="body1" sx={{ ml: 2 }}>
      {messages.loadingTransactions}
    </Typography>
  </Box>
);

/**
 * Error Alert component
 */
const ErrorAlert = ({ message }: { message: string }) => (
  <Alert severity="error" sx={{ mt: 2, mb: 2 }}>
    {message}
  </Alert>
);

/**
 * The DataVisualization component displays financial data visualizations
 * and transaction history for a given date range.
 */
const DataVisualization = observer(() => {
  // Create the store instance only once using useMemo
  const store = React.useMemo(() => new DataVisualizationStore(), []);

  return (
    <Box sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {messages.pageTitle}
      </Typography>

      {/* Error display */}
      {store.error && <ErrorAlert message={store.error} />}
      
      {/* Date Range Picker */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <DateRangePicker 
          startDate={store.startDate} 
          endDate={store.endDate} 
          onDateChange={store.handleDateChange}
          isLoading={store.isLoading}
        />
      </Paper>
      
      {/* Loading indicator or content */}
      {store.isLoading ? (
        <LoadingIndicator />
      ) : (
        <>
          {/* Summary Cards - Always Visible */}
          <Paper sx={{ p: 2, mb: 3 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              {messages.financialSummaryHeader}
            </Typography>
            <SummaryCards store={store} />
          </Paper>
          
          {/* Main Content Area with Tabs */}
          <Paper sx={{ width: '100%' }}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs 
                value={store.tabValue} 
                onChange={store.handleTabChange} 
                aria-label="visualization tabs"
                centered
              >
                <Tab label={messages.categoriesTabLabel} {...a11yProps(0, 'visualization')} />
                <Tab label={messages.treemapTabLabel} {...a11yProps(1, 'visualization')} />
              </Tabs>
            </Box>
            
            {/* Tab Panels */}
            <TabPanel value={store.tabValue} index={0} idPrefix="visualization">
              <PieChartView store={store} />
            </TabPanel>
            <TabPanel value={store.tabValue} index={1} idPrefix="visualization">
              <TreemapView store={store} />
            </TabPanel>
          </Paper>
          
          {/* Transactions Table */}
          <TransactionsTable store={store} />
        </>
      )}
    </Box>
  );
});

export default DataVisualization; 