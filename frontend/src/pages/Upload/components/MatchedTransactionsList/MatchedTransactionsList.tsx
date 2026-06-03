import TransactionRow from "./TransactionRow";
import { Category, Group, Transaction } from "../../../../types";
import { observer } from "mobx-react";
import ListHeader from "./ListHeader";

type TransactionListProps = {
  transactions: Transaction[];
  types: Group[];
  categories: Category[];
};

const MatchedTransactionsList = observer(
  ({ transactions }: TransactionListProps) => {
    return (
      <>
        <ListHeader />
        {transactions.map((transaction) => (
          <TransactionRow
            key={transaction.id}
            transaction={transaction}
            isExactMatch={transaction.match!.confidence === 100}
          />
        ))}
      </>
    );
  },
);

export default MatchedTransactionsList;
