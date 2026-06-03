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
  Chip
} from '@mui/material';
import { DataVisualizationStore } from '../data_visualization_presenter';
import { formatDate, formatCurrency } from '../utils';
import { messages } from '../data_visualization_messages';

/**
 * TransactionsTable component displays a paginated table of transactions
 */
const TransactionsTable = observer(({ store }: { store: DataVisualizationStore }) => {
  const handleChangePage = (_event: unknown, newPage: number) => {
    store.setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    store.setRowsPerPage(parseInt(event.target.value, 10));
  };

  return (
    <Paper sx={{ width: '100%', mt: 3, overflow: 'hidden' }}>
      <Typography variant="h5" sx={{ p: 2 }}>
        {messages.transactionsHeader}
      </Typography>
      
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader aria-label="transactions table">
          <TableHead>
            <TableRow>
              <TableCell>{messages.dateColumn}</TableCell>
              <TableCell>{messages.descriptionColumn}</TableCell>
              <TableCell>{messages.categoryColumn}</TableCell>
              <TableCell align="right">{messages.amountColumn}</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {store.visibleTransactions.map((transaction) => (
              <TableRow 
                key={transaction.id}
                hover
                sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  {formatDate(transaction.date)}
                </TableCell>
                <TableCell>{transaction.description}</TableCell>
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
                <TableCell align="right" sx={{ 
                  color: transaction.value < 0 ? 'error.main' : 'success.main',
                  fontWeight: 'medium'
                }}>
                  {formatCurrency(transaction.value, transaction.currency)}
                </TableCell>
              </TableRow>
            ))}
            {store.visibleTransactions.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center" sx={{ py: 3 }}>
                  <Typography variant="body1" color="text.secondary">
                    {messages.noTransactionsFound}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      
      <TablePagination
        rowsPerPageOptions={[10, 25, 50]}
        component="div"
        count={store.transactions.length}
        rowsPerPage={store.rowsPerPage}
        page={store.page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
});

export default TransactionsTable; 