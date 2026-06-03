import React, { useState } from "react";
import { observer } from "mobx-react";
import { 
  Typography, 
  Box, 
  Paper, 
  CircularProgress,
  Alert,
  Button,
  Divider,
  Tabs,
  Tab
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { CategoryManagementStore } from "./category_management_presenter";
import { messages } from "./category_management_messages";
import { TabPanel, a11yProps } from "../../components/TabPanel";

import { GroupsHeader } from "./components/GroupsHeader";
import { GroupsTabs } from "./components/GroupsTabs";
import { GroupHeader } from "./components/GroupHeader";
import { CategoryList } from "./components/CategoryList";
import { CategoryFooter } from "./components/CategoryFooter";
import { CreateGroupDialog } from "./components/CreateGroupDialog";
import { CreateCategoryDialog } from "./components/CreateCategoryDialog";
import TemplateList from "./components/TemplateList";
import CreateTemplateDialog from "./components/CreateTemplateDialog";
import TransactionsTable from "./components/TransactionsTable";

/**
 * Main component for the Category Management page UI
 * Now initializes its own store and handles all functionality
 */
const CategoryManagement = observer(() => {
  // Initialize the store only once using useMemo
  const store = React.useMemo(() => new CategoryManagementStore(), []);

  return (
    <Box sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        {messages.dataManagementTitle}
      </Typography>

      {/* Management Type Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs 
          value={store.activeTab} 
          onChange={store.handleTabChange} 
          aria-label="data management tabs"
        >
          <Tab label={messages.categoriesTabLabel} {...a11yProps(0, 'management')} />
          <Tab label={messages.templatesTabLabel} {...a11yProps(1, 'management')} />
          <Tab label={messages.transactionsTabLabel} {...a11yProps(2, 'management')} />
        </Tabs>
      </Box>

      {/* Category Management Tab - Original Layout Preserved */}
      <TabPanel value={store.activeTab} index={0} idPrefix="management">
        {/* Loading state */}
        {store.isLoading && (
          <Box display="flex" justifyContent="center" my={4}>
            <CircularProgress />
          </Box>
        )}
        
        {/* Error display */}
        {store.error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {store.error}
          </Alert>
        )}
        
        {/* Main content when groups exist - original structure */}
        {!store.isLoading && store.groups.length > 0 && (
          <Box sx={{ pt: 2 }}>
            {/* Groups section */}
            <Box sx={{ mb: 3 }}>
              <GroupsHeader
                store={store}
                onPageChange={store.handleGroupPageChange}
              />
              
              <GroupsTabs
                store={store}
                onChange={store.handleGroupChange}
              />
            </Box>
            
            {/* Categories section */}
            <Paper sx={{ p: 2, mb: 2 }}>
              <GroupHeader
                store={store}
                onEditKeyDown={store.handleGroupEditKeyDown}
              />
              
              <CategoryList
                store={store}
                onEditKeyDown={store.handleCategoryEditKeyDown}
              />
              
              <CategoryFooter
                store={store}
                onPageChange={store.handleCategoryPageChange}
              />
            </Paper>
          </Box>
        )}
        
        {/* Empty state when no groups exist */}
        {!store.isLoading && store.groups.length === 0 && (
          <Box display="flex" justifyContent="center" mt={3}>
            <Button 
              startIcon={<AddIcon />} 
              variant="contained"
              onClick={store.openCreateGroupDialog}
            >
              {messages.addNewGroup}
            </Button>
          </Box>
        )}
      </TabPanel>

      {/* Templates Management Tab */}
      <TabPanel value={store.activeTab} index={1} idPrefix="management">
        <Box sx={{ pt: 2 }}>
          <Typography variant="h5" gutterBottom>
            {messages.templateManagementHeader}
          </Typography>
          
          <Typography variant="body1" component="div" sx={{ mb: 2 }}>
            Templates define how your CSV files are parsed during import. Configure column mappings and exclusion rules.
          </Typography>
          
          {/* Loading state */}
          {store.templatesLoading && (
            <Box display="flex" justifyContent="center" my={4}>
              <CircularProgress />
            </Box>
          )}
          
          {/* Error display */}
          {store.error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {store.error}
            </Alert>
          )}
          
          {/* Template List */}
          <TemplateList 
            store={store}
            onCreateTemplate={() => store.openCreateTemplateDialog()}
            onEditTemplate={(template) => {
              store.editingTemplate = template;
              store.editTemplateDialogOpen = true;
            }}
            onDeleteTemplate={(templateId) => {
              // TODO: Implement delete template functionality
              console.log(`Would delete template with ID: ${templateId}`);
              if (window.confirm("Are you sure you want to delete this template?")) {
                // Placeholder for delete functionality
                store.templates = store.templates.filter(t => t.id !== templateId);
              }
            }}
          />
        </Box>
      </TabPanel>

      {/* Transactions Management Tab */}
      <TabPanel value={store.activeTab} index={2} idPrefix="management">
        <TransactionsTable store={store} />
      </TabPanel>
      
      {/* Dialogs - outside the tabs since they're modal */}
      <CreateGroupDialog
        store={store}
      />
      
      <CreateCategoryDialog
        store={store}
      />
      
      <CreateTemplateDialog
        store={store}
        open={store.createTemplateDialogOpen}
        onClose={() => store.closeCreateTemplateDialog()}
        editingTemplate={null}
      />
      
      {store.editingTemplate && (
        <CreateTemplateDialog
          store={store}
          open={store.editTemplateDialogOpen}
          onClose={() => store.closeEditTemplateDialog()}
          editingTemplate={store.editingTemplate}
        />
      )}
    </Box>
  );
});

export default CategoryManagement; 