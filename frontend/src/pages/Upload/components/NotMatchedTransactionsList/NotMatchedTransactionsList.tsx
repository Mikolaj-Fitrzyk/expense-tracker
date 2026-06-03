import TransactionRow from "./TransactionRow";
import { Category, Group } from "../../../../types";
import { InteractableTransaction } from "../../upload_presenter";
import { observer } from "mobx-react";
import ListHeader from "./ListHeader";

type TransactionListProps = {
  transactions: InteractableTransaction[];
  types: Group[];
  categories: Category[];
};

const NotMatchedTransactionsList = observer(
  ({ transactions, types, categories }: TransactionListProps) => {
    return (
      <>
        <ListHeader />
        {transactions.map((interactable) => (
          <TransactionRow
            key={`${interactable.transaction.date}:${interactable.transaction.value}:${interactable.transaction.description}`}
            transaction={interactable.transaction}
            match={interactable.match}
            groups={types}
            categories={categories}
          />
        ))}
      </>
    );
  },
);

export default NotMatchedTransactionsList;
