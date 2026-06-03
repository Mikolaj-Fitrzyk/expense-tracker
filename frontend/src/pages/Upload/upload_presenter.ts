import { Category, Group, Match, ImportTemplate, Transaction } from "../../types";
import { downloadCsv } from "../../utils/download_csv";
import {
  computed,
  makeAutoObservable,
  observable,
  runInAction,
  toJS,
} from "mobx";
import {
  fetchCategories,
  fetchGroups,
  fetchTemplates,
  submitMatchedTransactions,
  uploadFile,
} from "../../api/BackendService";
import React from "react";

export const enum UploadState {
  IDLE = 1,
  LOADING,
  SUCCESS,
  ERROR,
}

export class InteractableTransaction {
  transaction: Transaction;
  match: InteractableMatch;

  constructor(transaction: Transaction, match: InteractableMatch) {
    this.transaction = transaction;
    this.match = match;
    makeAutoObservable(this);
  }
}

export class RelevantWord {
  word: string;
  relevant: boolean;

  constructor(word: string, relevant: boolean = false) {
    this.word = word;
    this.relevant = relevant;
    makeAutoObservable(this);
  }
}

export class InteractableMatch {
  category: Category | null;
  relevantWords: RelevantWord[];

  constructor(category: Category | null, relevantWords: RelevantWord[]) {
    this.category = category;
    this.relevantWords = relevantWords;
    makeAutoObservable(this);
  }

  @computed
  get isCategorized() {
    return (
      this.category !== null && this.relevantWords.some((word) => word.relevant)
    );
  }
}

export class UploadStore {
  // Sourced from BE
  templates: ImportTemplate[] = [];
  types: Group[] = [];
  categories: Category[] = [];
  // Selected by user
  selectedTemplate: ImportTemplate | null = null;
  selectedFile: File | null = null;
  // BE response after upload
  matchedTransactions: Transaction[] = [];
  // Transactions that could not be matched by the BE, to be categorised by the user
  interactableToMatchTransactions: InteractableTransaction[] = [];
  // Result of the submit action
  submitResults: Transaction[] = [];

  uploadState: UploadState = UploadState.IDLE;
  uploadError: string | null = null;
  submitState: UploadState = UploadState.IDLE;
  submitError: string | null = null;

  constructor() {
    makeAutoObservable(this);
    this.fetchTemplates();

    // reaction(
    //   () =>
    //     this.interactableNotMatchedTransactions.flatMap((txn) =>
    //       txn.match.relevantWords.map((word) => word.relevant),
    //     ),
    //   (relevantStatuses) => {
    //     console.log("Relevant word state changed:", relevantStatuses);
    //     // Place any logic here that you want to trigger when any relevant word changes
    //   },
    // );
    //
    // reaction(
    //   () =>
    //     this.interactableNotMatchedTransactions.map((it) => it.match.category),
    //   (categories) => {
    //     // You can check which categories have been set or changed
    //     categories.forEach((category, index) => {
    //       if (category) {
    //         console.log(`Category set for transaction ${index}:`, category);
    //         // Perform any additional actions you need here
    //       }
    //     });
    //   },
    // );
  }

  fetchTemplates = () => {
    this.uploadState = UploadState.LOADING;
    fetchTemplates()
      .then((fetchedTemplates) => {
        runInAction(() => {
          this.templates = fetchedTemplates;
          console.log(fetchedTemplates);
          this.uploadState = UploadState.IDLE;
        });
      })
      .catch((error) => {
        console.log("bad");
        console.log(error);
      });
  };

  selectTemplate = (
    _event: React.SyntheticEvent,
    selected: ImportTemplate | null,
  ) => {
    console.log(toJS(selected));
    runInAction(() => {
      this.selectedTemplate = selected;
    });
  };

  selectFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log(`Selected file: ${file.name}`);
      runInAction(() => {
        this.selectedFile = file;
      });
    }
  };

  uploadFile = async () => {
    this.uploadState = UploadState.LOADING;
    try {
      const transactionsP = uploadFile({
        file: this.selectedFile!,
        template: this.selectedTemplate!,
      });
      const typesP = fetchGroups();
      const categoriesP = fetchCategories();
      const [transactions, types, categories] = await Promise.all([
        transactionsP,
        typesP,
        categoriesP,
      ]);
      const interactableNotMatchedTransactions: InteractableTransaction[] = [];
      for (const transaction of transactions.notMatched) {
        interactableNotMatchedTransactions.push(
          new InteractableTransaction(
            transaction,
            new InteractableMatch(
              null,
              transaction.matchKey
                .split(" ")
                .map((w) => new RelevantWord(w, false)),
            ),
          ),
        );
      }
      console.log(transactions.matched);
      console.log(interactableNotMatchedTransactions);
      runInAction(() => {
        this.uploadState = UploadState.SUCCESS;
        this.matchedTransactions = transactions.matched;
        this.interactableToMatchTransactions = observable.array(
          interactableNotMatchedTransactions,
        );
        this.types = types;
        this.categories = categories;
      });
    } catch (error) {
      runInAction(() => {
        this.uploadState = UploadState.ERROR;
        this.uploadError = `Failed to upload: ${error}`;
      });
    }
  };

  submitTransactions = async () => {
    if (this.anyUncategorised) {
      return;
    }
    this.submitState = UploadState.LOADING;
    try {
      const transactionsToSubmit: Transaction[] = [];
      for (const matched of this.interactableToMatchTransactions) {
        let words = "";
        for (const word of matched.match.relevantWords) {
          if (word.relevant) words = words + " " + word.word;
        }
        const match: Match = {
          category: matched.match.category!,
          words: words,
          id: null,
          confidence: null,
        };
        const transaction: Transaction = matched.transaction;
        transaction.match = match;

        transactionsToSubmit.push(transaction);
      }
      console.log(transactionsToSubmit);
      const response = await submitMatchedTransactions({
        categorised: transactionsToSubmit,
      });
      console.log(toJS(response));
      this.submitResults = response;

      this.downloadSubmittedAsCsv();
    } catch (error) {
      runInAction(() => {
        this.submitState = UploadState.ERROR;
        this.submitError = `Failed to submit: ${error}`;
      });
    }
  };

  downloadSubmittedAsCsv = () => {
    const data = this.submitResults.map(
      (tx) =>
        new Map<string, string>([
          ["Id", String(tx.id)],
          ["Template Id", String(tx.templateId)],
          ["User Id", String(tx.userId)],
          ["Date", tx.date],
          ["Value", String(tx.value)],
          ["Currency", tx.currency],
          ["Description", tx.description],
          ["Bank Account", tx.bankAccount],
          ["Category", tx.match!.category!.label],
          ["Type", tx.match!.category!.type!],
          ["Group", tx.match!.category!.group!.label],
        ]),
    );

    console.log(data);

    // Trigger the CSV download
    downloadCsv("hello.csv", data);
  };

  @computed
  get anyUncategorised() {
    return this.interactableToMatchTransactions.some(
      (t) => !t.match.isCategorized,
    );
  }
}
