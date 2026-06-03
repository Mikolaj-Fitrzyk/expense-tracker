import React, { useMemo } from 'react';
import { observer } from 'mobx-react';
import { Box, Card, CardContent, Typography, Grid } from '@mui/material';
import { DataVisualizationStore } from '../data_visualization_presenter';

// Helper function to format currency
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

interface SummaryCardsProps {
  store: DataVisualizationStore;
}

const SummaryCards = observer(({ store }: SummaryCardsProps) => {
  // Calculate summary metrics
  const { totalIncome, totalExpenses, netSavings, totalIgnored } = useMemo(() => {
    let totalIncome = 0;
    let totalExpenses = 0;
    let totalIgnored = 0;
    
    // Process data from the categorized structure
    store.categorizedData.forEach(groupData => {
      totalIncome += groupData.summary.income;
      totalExpenses += groupData.summary.expense;
      totalIgnored += groupData.summary.ignored;
    });
    
    const netSavings = totalIncome - totalExpenses;
    
    return { totalIncome, totalExpenses, netSavings, totalIgnored };
  }, [store.categorizedData]);
  
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={3}>
        {/* Total Income */}
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%', 
              backgroundColor: 'success.light',
              color: 'success.contrastText'
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="medium">
                Total Income
              </Typography>
              <Typography variant="h5" component="div" fontWeight="bold">
                {formatCurrency(totalIncome)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Total Expenses */}
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%', 
              backgroundColor: 'error.light',
              color: 'error.contrastText'
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="medium">
                Total Expenses
              </Typography>
              <Typography variant="h5" component="div" fontWeight="bold">
                {formatCurrency(totalExpenses)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Net Savings */}
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%', 
              backgroundColor: netSavings >= 0 ? 'info.light' : 'warning.light',
              color: netSavings >= 0 ? 'info.contrastText' : 'warning.contrastText'
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="medium">
                Net Savings
              </Typography>
              <Typography variant="h5" component="div" fontWeight="bold">
                {formatCurrency(netSavings)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        {/* Total Ignored - Previously was Largest Expense */}
        <Grid item xs={12} sm={6} md={3}>
          <Card 
            sx={{ 
              height: '100%', 
              backgroundColor: 'grey.300',
              color: 'text.primary'
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="medium">
                Ignored Transactions
              </Typography>
              <Typography variant="h5" component="div" fontWeight="bold">
                {formatCurrency(totalIgnored)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
});

export default SummaryCards; 