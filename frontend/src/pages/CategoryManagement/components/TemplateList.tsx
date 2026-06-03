import React from 'react';
import { observer } from 'mobx-react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Button,
  Box,
  IconButton,
  Divider,
  CircularProgress,
  Pagination,
  Tooltip,
  Chip,
  Alert
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { CategoryManagementStore } from '../category_management_presenter';
import { messages } from '../category_management_messages';
import { ImportTemplate } from '../../../types';

interface TemplateListProps {
  store: CategoryManagementStore;
  onCreateTemplate: () => void;
  onEditTemplate: (template: ImportTemplate) => void;
  onDeleteTemplate: (templateId: number) => void;
}

/**
 * TemplateList component displays a list of import templates
 * and provides controls for template management
 */
const TemplateList = observer(({ 
  store, 
  onCreateTemplate,
  onEditTemplate,
  onDeleteTemplate
}: TemplateListProps) => {
  const handlePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    store.setTemplatesPage(page);
  };

  return (
    <Paper elevation={2} sx={{ p: 2, mt: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6">
          {messages.templatesListTitle}
        </Typography>
        <Button 
          startIcon={<AddIcon />} 
          variant="contained"
          onClick={onCreateTemplate}
        >
          {messages.addNewTemplate}
        </Button>
      </Box>
      
      <Divider sx={{ mb: 2 }} />
      
      {/* Loading state */}
      {store.templatesLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      )}
      
      {/* Error display */}
      {store.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {store.error}
        </Alert>
      )}
      
      {/* Template list */}
      {!store.templatesLoading && (
        <>
          {store.visibleTemplates.length > 0 ? (
            <List>
              {store.visibleTemplates.map((template, index) => (
                <React.Fragment key={template.id}>
                  {index > 0 && <Divider />}
                  <ListItem 
                    disablePadding
                    secondaryAction={
                      <>
                        <Tooltip title={messages.editTemplate}>
                          <IconButton 
                            edge="end" 
                            onClick={() => onEditTemplate(template)}
                            sx={{ mr: 1 }}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={messages.deleteTemplate}>
                          <IconButton 
                            edge="end" 
                            onClick={() => template.id && onDeleteTemplate(template.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </>
                    }
                  >
                    <ListItemButton
                      selected={store.selectedTemplateIndex === index}
                      onClick={() => store.handleTemplateSelect(index)}
                    >
                      <ListItemText 
                        primary={template.label}
                        secondaryTypographyProps={{ component: 'div' }} 
                        secondary={
                          <Box component="span" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 0.5 }}>
                            <Chip 
                              label={`Date: Column ${template.dateColumn}`} 
                              size="small" 
                              variant="outlined" 
                            />
                            <Chip 
                              label={`Description: Column ${template.descriptionColumn}`} 
                              size="small" 
                              variant="outlined" 
                            />
                            <Chip 
                              label={`Bank Account: Column ${template.bankAccountColumn}`} 
                              size="small" 
                              variant="outlined" 
                            />
                            {template.hasSingleAmountColumn ? (
                              <Chip 
                                label={`Amount: Column ${template.amountColumn}`} 
                                size="small" 
                                variant="outlined" 
                              />
                            ) : (
                              <>
                                <Chip 
                                  label={`Credit: Column ${template.creditColumn}`} 
                                  size="small" 
                                  variant="outlined" 
                                />
                                <Chip 
                                  label={`Debit: Column ${template.debitColumn}`} 
                                  size="small" 
                                  variant="outlined" 
                                />
                              </>
                            )}
                          </Box>
                        }
                      />
                    </ListItemButton>
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" component="div" color="text.secondary">
                {messages.noTemplates}
              </Typography>
              <Button 
                variant="contained" 
                startIcon={<AddIcon />}
                onClick={onCreateTemplate}
                sx={{ mt: 2 }}
              >
                {messages.addNewTemplate}
              </Button>
            </Box>
          )}
          
          {/* Pagination */}
          {store.totalTemplatePages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Pagination
                count={store.totalTemplatePages}
                page={store.templatesPage}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </Paper>
  );
});

export default TemplateList; 