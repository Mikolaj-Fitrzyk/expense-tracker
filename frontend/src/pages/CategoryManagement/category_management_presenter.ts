import { observable, action, computed, makeObservable, runInAction } from "mobx";
import { CategoryType, Group, Category, Transaction, ImportTemplate, CreateTemplateRequest } from "../../types";
import { 
  fetchCategories,
  createCategory,
  updateCategory,
  fetchGroups,
  createGroup,
  updateGroup,
  fetchTransactionsByDateRange,
  fetchTemplates,
  createTemplate
} from "../../api/BackendService";

// Constants
const GROUPS_PER_PAGE = 8;
const CATEGORIES_PER_PAGE = 10;
const TRANSACTIONS_PER_PAGE = 20;
const TEMPLATES_PER_PAGE = 5;
const DEFAULT_DATE_FORMAT = "dd/MM/yyyy";

export class CategoryManagementStore {
  // Observable properties
  @observable groups: Group[] = [];
  @observable categories: Category[] = [];
  @observable templates: ImportTemplate[] = [];
  @observable isLoading = true;
  @observable error: string | null = null;
  
  // Edit State
  @observable editingGroup: { id: number; label: string; originalLabel: string } | null = null;
  @observable editingCategory: { id: number; label: string; originalLabel: string } | null = null;
  @observable editingTemplate: ImportTemplate | null = null;
  
  // Pagination and selection state
  @observable groupsPage = 1;
  @observable categoriesPage = 1;
  @observable templatesPage = 1;
  @observable selectedGroupIndex = 0;
  @observable selectedTemplateIndex = -1; // -1 means no template selected
  
  // Top-level UI state
  @observable activeTab = 0;
  
  // Dialog states
  @observable createGroupDialogOpen = false;
  @observable createCategoryDialogOpen = false;
  @observable createTemplateDialogOpen = false;
  @observable editTemplateDialogOpen = false;
  
  // Form values
  @observable newGroupLabel = "";
  @observable newCategoryLabel = "";
  @observable newCategoryType = CategoryType.EXPENSE;
  @observable newTemplate: CreateTemplateRequest = {
    label: "",
    dateColumn: 0,
    descriptionColumn: 0,
    bankAccountColumn: 0,
    amountColumn: null,
    creditColumn: null,
    debitColumn: null,
    hasSingleAmountColumn: true,
    dateFormat: DEFAULT_DATE_FORMAT,
    excludePatterns: []
  };
  
  // Transaction related properties
  @observable transactions: Transaction[] = [];
  @observable transactionsPage = 0;
  @observable transactionsRowsPerPage = TRANSACTIONS_PER_PAGE;
  @observable startDate: string = new Date(new Date().getFullYear(), 0, 2).toISOString().split('T')[0]; // Default to January 2 of current year
  @observable endDate: string = new Date().toISOString().split('T')[0]; // Default to today
  @observable transactionsLoading = false;
  @observable templatesLoading = false;
  
  constructor() {
    makeObservable(this);
    this.loadData();
  }
  
  // Computed properties
  @computed get sortedGroups() {
    return [...this.groups].sort((a, b) => a.label.localeCompare(b.label));
  }
  
  @computed get totalGroupPages() {
    return Math.max(1, Math.ceil(this.sortedGroups.length / GROUPS_PER_PAGE));
  }
  
  @computed get visibleGroups() {
    return this.sortedGroups.slice(
      (this.groupsPage - 1) * GROUPS_PER_PAGE,
      this.groupsPage * GROUPS_PER_PAGE
    );
  }
  
  @computed get selectedGroup() {
    return this.selectedGroupIndex < this.visibleGroups.length
      ? this.visibleGroups[this.selectedGroupIndex]
      : null;
  }
  
  @computed get totalCategoryPages() {
    if (!this.selectedGroup) return 1;
    const groupCategories = this.getCategoriesForGroup(this.selectedGroup.id);
    return Math.max(1, Math.ceil(groupCategories.length / CATEGORIES_PER_PAGE));
  }
  
  @computed get visibleCategories() {
    if (!this.selectedGroup) return [];
    
    const groupCategories = this.getCategoriesForGroup(this.selectedGroup.id);
    return groupCategories.slice(
      (this.categoriesPage - 1) * CATEGORIES_PER_PAGE,
      this.categoriesPage * CATEGORIES_PER_PAGE
    );
  }
  
  @computed get visibleTransactions() {
    return this.transactions.slice(
      this.transactionsPage * this.transactionsRowsPerPage,
      this.transactionsPage * this.transactionsRowsPerPage + this.transactionsRowsPerPage
    );
  }
  
  @computed get sortedTemplates() {
    return [...this.templates].sort((a, b) => a.label.localeCompare(b.label));
  }
  
  @computed get totalTemplatePages() {
    return Math.max(1, Math.ceil(this.sortedTemplates.length / TEMPLATES_PER_PAGE));
  }
  
  @computed get visibleTemplates() {
    return this.sortedTemplates.slice(
      (this.templatesPage - 1) * TEMPLATES_PER_PAGE,
      this.templatesPage * TEMPLATES_PER_PAGE
    );
  }
  
  @computed get selectedTemplate() {
    return this.selectedTemplateIndex >= 0 && this.selectedTemplateIndex < this.visibleTemplates.length
      ? this.visibleTemplates[this.selectedTemplateIndex]
      : null;
  }
  
  // Top-level tab management
  @action handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    this.activeTab = newValue;
    
    // Load transactions when switching to transactions tab
    if (newValue === 2 && this.transactions.length === 0) {
      this.loadTransactions();
    }
    
    // Load templates when switching to templates tab
    if (newValue === 1 && this.templates.length === 0) {
      this.loadTemplates();
    }
  };
  
  // Event handlers for UI components
  @action handleGroupChange = (_event: React.SyntheticEvent, newIndex: number) => {
    this.setSelectedGroupIndex(newIndex);
  };
  
  @action handleGroupPageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    this.setGroupsPage(page);
  };
  
  @action handleCategoryPageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    this.setCategoriesPage(page);
  };
  
  @action handleTransactionsPageChange = (_event: unknown, newPage: number) => {
    this.setTransactionsPage(newPage);
  };

  @action handleTransactionsRowsPerPageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setTransactionsRowsPerPage(parseInt(event.target.value, 10));
  };
  
  @action handleTemplatePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    this.setTemplatesPage(page);
  };
  
  @action handleTemplateSelect = (index: number) => {
    this.selectedTemplateIndex = index;
  };
  
  @action handleGroupEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      this.saveGroupEdit();
    }
  };
  
  @action handleCategoryEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      this.saveCategoryEdit();
    }
  };
  
  // Methods to get related data
  getCategoriesForGroup = (groupId: number): Category[] => {
    return this.categories
      .filter(category => category.group!.id === groupId)
      .sort((a, b) => a.label.localeCompare(b.label));
  }
  
  // CRUD Actions
  @action loadData = async () => {
    this.isLoading = true;
    this.error = null;
    
    try {
      const [groups, categories] = await Promise.all([
        fetchGroups(),
        fetchCategories()
      ]);
      
      runInAction(() => {
        this.groups = groups;
        this.categories = categories;
        this.isLoading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to load data";
        this.isLoading = false;
      });
    }
  }
  
  @action loadTemplates = async () => {
    this.templatesLoading = true;
    this.error = null;
    
    try {
      const templates = await fetchTemplates();
      
      runInAction(() => {
        this.templates = templates;
        this.templatesLoading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to load templates";
        this.templatesLoading = false;
        console.error(error);
      });
    }
  }
  
  @action loadTransactions = async () => {
    this.transactionsLoading = true;
    this.error = null;
    
    try {
      const from = new Date(this.startDate);
      const to = new Date(this.endDate);
      
      console.log(`Loading transactions for date range: ${from.toDateString()} to ${to.toDateString()}`);
      
      const data = await fetchTransactionsByDateRange(from, to);
      
      runInAction(() => {
        this.transactions = data;
        this.transactionsLoading = false;
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to load transactions. Please try again.";
        this.transactionsLoading = false;
        console.error(error);
      });
    }
  }
  
  @action handleDateChange = (startDate: string, endDate: string) => {
    this.startDate = startDate;
    this.endDate = endDate;
    this.loadTransactions();
  };
  
  @action setStartDate = (date: string) => {
    this.startDate = date;
  }
  
  @action setEndDate = (date: string) => {
    this.endDate = date;
  }
  
  @action setTransactionsPage = (page: number) => {
    this.transactionsPage = page;
  }
  
  @action setTransactionsRowsPerPage = (rowsPerPage: number) => {
    this.transactionsRowsPerPage = rowsPerPage;
    this.transactionsPage = 0; // Reset to first page when changing rows per page
  }
  
  @action createGroup = async (groupData: { name: string }) => {
    try {
      const newGroup = await createGroup(groupData);
      
      runInAction(() => {
        this.groups.push(newGroup);
        // Navigate to the page containing the new group
        const newIndex = this.sortedGroups.findIndex(g => g.id === newGroup.id);
        this.groupsPage = Math.ceil((newIndex + 1) / GROUPS_PER_PAGE);
        this.selectedGroupIndex = newIndex % GROUPS_PER_PAGE;
      });
      
      return newGroup;
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to create group";
      });
      throw error;
    }
  }
  
  @action createCategory = async (categoryData: { name: string; groupId: number; type: CategoryType }) => {
    try {
      const newCategory = await createCategory(categoryData);
      
      runInAction(() => {
        this.categories.push(newCategory);
        // Reset to first page of categories
        this.categoriesPage = 1;
      });
      
      return newCategory;
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to create category";
      });
      throw error;
    }
  }
  
  // Edit operations
  @action startGroupEdit = (groupId: number) => {
    const group = this.groups.find(g => g.id === groupId);
    if (group) {
      this.editingGroup = {
        id: group.id,
        label: group.label,
        originalLabel: group.label
      };
    }
  }
  
  @action updateGroupLabel = (newLabel: string) => {
    if (this.editingGroup) {
      this.editingGroup.label = newLabel;
    }
  }
  
  @action saveGroupEdit = async () => {
    if (!this.editingGroup) return;
    
    try {
      await updateGroup(this.editingGroup.id, {
        name: this.editingGroup.label
      });
      
      runInAction(() => {
        const group = this.groups.find(g => g.id === this.editingGroup!.id);
        if (group) {
          group.label = this.editingGroup!.label;
        }
        this.editingGroup = null;
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to update group";
        this.cancelGroupEdit();
      });
    }
  }
  
  @action cancelGroupEdit = () => {
    this.editingGroup = null;
  }
  
  @action startEditingCategory = (category: Category) => {
    this.editingCategory = {
      id: category.id!,
      label: category.label,
      originalLabel: category.label
    };
  }
  
  @action updateCategoryLabel = (newLabel: string) => {
    if (this.editingCategory) {
      this.editingCategory.label = newLabel;
    }
  }
  
  @action saveCategoryEdit = async () => {
    if (!this.editingCategory) return;
    
    try {
      await updateCategory(this.editingCategory.id, {
        name: this.editingCategory.label
      });
      
      runInAction(() => {
        const category = this.categories.find(c => c.id === this.editingCategory!.id);
        if (category) {
          category.label = this.editingCategory!.label;
        }
        this.editingCategory = null;
      });
    } catch (error) {
      runInAction(() => {
        this.error = "Failed to update category";
        this.cancelCategoryEdit();
      });
    }
  }
  
  @action cancelCategoryEdit = () => {
    this.editingCategory = null;
  }
  
  // UI State Actions
  @action setGroupsPage = (page: number) => {
    this.groupsPage = page;
    this.selectedGroupIndex = 0;
    this.categoriesPage = 1;
  }
  
  @action setCategoriesPage = (page: number) => {
    this.categoriesPage = page;
  }
  
  @action setTemplatesPage = (page: number) => {
    this.templatesPage = page;
  }
  
  @action setSelectedGroupIndex = (index: number) => {
    this.selectedGroupIndex = index;
    this.categoriesPage = 1;
  }
  
  @action openCreateGroupDialog = () => {
    this.newGroupLabel = "";
    this.createGroupDialogOpen = true;
  }
  
  @action closeCreateGroupDialog = () => {
    this.createGroupDialogOpen = false;
  }
  
  @action openCreateCategoryDialog = () => {
    this.newCategoryLabel = "";
    this.newCategoryType = CategoryType.EXPENSE;
    this.createCategoryDialogOpen = true;
  }
  
  @action closeCreateCategoryDialog = () => {
    this.createCategoryDialogOpen = false;
  }
  
  @action resetNewTemplate = () => {
    this.newTemplate = {
      label: "", 
      dateColumn: 0,
      descriptionColumn: 0,
      bankAccountColumn: 0,
      amountColumn: null, 
      creditColumn: null,
      debitColumn: null,
      hasSingleAmountColumn: true,
      dateFormat: DEFAULT_DATE_FORMAT,
      excludePatterns: []
    };
  }
  
  @action openCreateTemplateDialog = () => {
    this.resetNewTemplate();
    this.editingTemplate = null;
    this.createTemplateDialogOpen = true;
  }
  
  @action closeCreateTemplateDialog = () => {
    this.createTemplateDialogOpen = false;
    this.resetNewTemplate();
  }
  
  @action closeEditTemplateDialog = () => {
    this.editTemplateDialogOpen = false;
    this.editingTemplate = null;
    this.resetNewTemplate();
  }
  
  @action setNewGroupLabel = (label: string) => {
    this.newGroupLabel = label;
  }
  
  @action setNewCategoryLabel = (label: string) => {
    this.newCategoryLabel = label;
  }
  
  @action setNewCategoryType = (type: CategoryType) => {
    this.newCategoryType = type;
  }
  
  @action setNewTemplateLabel = (label: string) => {
    if (this.newTemplate) {
      this.newTemplate.label = label;
    }
  }
  
  @action setNewTemplateDateFormat = (format: string) => {
    if (this.newTemplate) {
      this.newTemplate.dateFormat = format;
    }
  }
  
  @action handleCreateGroup = () => {
    if (!this.newGroupLabel.trim()) return;
    
    this.createGroup({ name: this.newGroupLabel })
      .then(() => this.closeCreateGroupDialog())
      .catch(error => console.error("Failed to create group:", error));
  }
  
  @action handleCreateCategory = () => {
    if (!this.newCategoryLabel.trim() || !this.selectedGroup) return;
    
    this.createCategory({
      name: this.newCategoryLabel,
      groupId: this.selectedGroup.id,
      type: this.newCategoryType
    })
      .then(() => this.closeCreateCategoryDialog())
      .catch(error => console.error("Failed to create category:", error));
  }
  
  @action handleCreateTemplate = () => {
    if (!this.newTemplate.label.trim()) return;
    
    this.createTemplate(this.newTemplate)
      .then(() => this.closeCreateTemplateDialog())
      .catch((error: Error) => console.error("Failed to create template:", error));
  }
  
  @action createTemplate = async (templateData: CreateTemplateRequest): Promise<ImportTemplate> => {
    try {
      this.templatesLoading = true;
      this.error = null;
      
      const createdTemplate = await createTemplate(templateData);
      
      runInAction(() => {
        this.templates.push(createdTemplate);
        this.templatesLoading = false;
      });
      
      return createdTemplate;
    } catch (error) {
      console.error("Failed to create template:", error);
      runInAction(() => {
        this.error = "Failed to create template";
        this.templatesLoading = false;
      });
      throw error;
    }
  }
} 