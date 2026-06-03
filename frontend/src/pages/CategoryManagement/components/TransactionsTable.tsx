import React from 'react';
import { observer } from 'mobx-react';
import { 
  Paper, 
  Typography, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  TablePagination,
  Chip,
  Box,
  TextField,
  Button,
  CircularProgress
} from '@mui/material';
import { CategoryManagementStore } from '../category_management_presenter';
import { formatDate, formatCurrency } from '../utils';
import { messages } from '../category_management_messages';
import { CategoryType } from '../../../types';

/**
 * TransactionsTable component displays a paginated table of transactions
 * It displays transaction data with date range filtering capabilities
 * 
 * @param {Object} props - Component props
 * @param {CategoryManagementStore} props.store - MobX store containing transaction data and methods
 */
const TransactionsTable = observer(({ store }: { store: CategoryManagementStore }) => {
  /**
   * Handle page change event from TablePagination
   * 
   * @param {unknown} _event - Pagination event (unused)
   * @param {number} newPage - New page index to display
   */
  const handleChangePage = (_event: unknown, newPage: number) => {
    store.setTransactionsPage(newPage);
  };

  /**
   * Handle rows per page change event from TablePagination
   * 
   * @param {React.ChangeEvent<HTMLInputElement>} event - Change event with new rows value
   */
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    store.setTransactionsRowsPerPage(parseInt(event.target.value, 10));
  };

  return (
    <Paper sx={{ width: '100%', mt: 3, overflow: 'hidden' }}>
      {/* Header section with title */}
      <Typography variant="h5" sx={{ p: 2 }}>
        {messages.transactionManagementHeader}
      </Typography>
      
      {/* Date Range Selector - Contains inputs to filter transactions by date */}
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="body1" component="span">
          {messages.dateRangeLabel}
        </Typography>
        {/* Start date input */}
        <TextField
          label={messages.fromLabel}
          type="date"
          value={store.startDate}
          onChange={(e) => store.setStartDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          size="small"
        />
        {/* End date input */}
        <TextField
          label={messages.toLabel}
          type="date"
          value={store.endDate}
          onChange={(e) => store.setEndDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
          size="small"
        />
        {/* Load button - Fetches transactions for the selected date range */}
        <Button 
          variant="contained" 
          onClick={() => store.handleDateChange(store.startDate, store.endDate)}
        >
          {messages.loadDataButton}
        </Button>
      </Box>
      
      {/* Loading indicator - Shown while transactions are being fetched */}
      {store.transactionsLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      )}
      
      {/* Transactions table - Only displayed when not loading */}
      {!store.transactionsLoading && (
        <>
          {/* Top pagination controls for easier navigation */}
          <TablePagination
            rowsPerPageOptions={[10, 25, 50]}
            component="div"
            count={store.transactions.length}
            rowsPerPage={store.transactionsRowsPerPage}
            page={store.transactionsPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          />
        
          {/* Table container with dynamic height to accommodate all content */}
          <TableContainer>
            <Table stickyHeader aria-label="transactions table">
              {/* Table header with column titles */}
              <TableHead>
                <TableRow>
                  <TableCell>{messages.dateColumn}</TableCell>
                  <TableCell>{messages.descriptionColumn}</TableCell>
                  <TableCell align="right">{messages.amountColumn}</TableCell>
                  <TableCell>{messages.groupColumn}</TableCell>
                  <TableCell>{messages.categoryColumn}</TableCell>
                  <TableCell>{messages.bankAccountColumn}</TableCell>
                </TableRow>
              </TableHead>
              {/* Table body containing transaction rows */}
              <TableBody>
                {/* Map through visible transactions and render a row for each */}
                {store.visibleTransactions.map((transaction) => (
                  <TableRow 
                    key={transaction.id}
                    hover
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                  >
                    {/* Date column - Formatted using the utility function */}
                    <TableCell component="th" scope="row">
                      {formatDate(transaction.date)}
                    </TableCell>
                    
                    {/* Description column - Raw transaction description */}
                    <TableCell>{transaction.description}</TableCell>
                    
                    {/* Amount column - Color based on category type: green for income, red for expenses, gray for ignored */}
                    <TableCell align="right" sx={{ 
                      color: transaction.match?.category?.type === CategoryType.INCOME 
                        ? 'success.main' 
                        : transaction.match?.category?.type === CategoryType.EXPENSE
                          ? 'error.main'
                          : 'text.secondary',
                      fontWeight: 'medium'
                    }}>
                      {formatCurrency(
                        // Apply sign based on category type
                        transaction.match?.category?.type === CategoryType.EXPENSE 
                          ? Math.abs(transaction.value) * -1  // Make expenses negative
                          : transaction.match?.category?.type === CategoryType.INCOME
                            ? Math.abs(transaction.value)  // Make income positive
                            : transaction.value,  // Leave uncategorized as is
                        transaction.currency
                      )}
                    </TableCell>
                    
                    {/* Group column - Shows the group of the category, if available */}
                    <TableCell>
                      {transaction.match?.category?.group?.label || "-"}
                    </TableCell>
                    
                    {/* Category column - Uses Chip for visual emphasis with color based on type */}
                    <TableCell>
                      {transaction.match?.category ? (
                        <Chip 
                          label={transaction.match.category.label} 
                          size="small" 
                          color={transaction.match.category.type === 'EXPENSE' ? 'error' : 'success'}
                        />
                      ) : (
                        <Chip label={messages.uncategorizedLabel} size="small" variant="outlined" />
                      )}
                    </TableCell>
                    
                    {/* Bank account column - Shows which account the transaction belongs to */}
                    <TableCell>
                      {transaction.bankAccount || "-"}
                    </TableCell>
                  </TableRow>
                ))}
                
                {/* Empty state - Displayed when no transactions match the selected criteria */}
                {store.visibleTransactions.length === 0 && !store.transactionsLoading && (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                      <Typography variant="body1" color="text.secondary">
                        {messages.noTransactionsFound}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
          
          {/* Bottom pagination controls - For navigating between pages of transactions */}
          <TablePagination
            rowsPerPageOptions={[10, 25, 50]}
            component="div"
            count={store.transactions.length}
            rowsPerPage={store.transactionsRowsPerPage}
            page={store.transactionsPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </>
      )}
    </Paper>
  );
});

export default TransactionsTable; 