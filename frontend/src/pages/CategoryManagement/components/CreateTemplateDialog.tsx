import React, { useState } from 'react';
import { observer } from 'mobx-react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  RadioGroup,
  Radio,
  Typography,
  Box,
  Chip,
  IconButton,
  InputAdornment
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { CategoryManagementStore } from '../category_management_presenter';
import { messages } from '../category_management_messages';
import { ImportTemplate } from '../../../types';

interface CreateTemplateDialogProps {
  store: CategoryManagementStore;
  open: boolean;
  onClose: () => void;
  editingTemplate: ImportTemplate | null;
}

/**
 * CreateTemplateDialog component provides a form for creating or editing import templates
 */
const CreateTemplateDialog = observer(({ 
  store, 
  open, 
  onClose,
  editingTemplate
}: CreateTemplateDialogProps) => {
  const [hasSingleAmount, setHasSingleAmount] = useState(
    editingTemplate ? editingTemplate.hasSingleAmountColumn : true
  );
  const [excludePattern, setExcludePattern] = useState('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Set the form values based on whether we're editing or creating
  React.useEffect(() => {
    if (editingTemplate) {
      // Map fields from editingTemplate (using label) to store.newTemplate
      // This populates the form when editing
      store.newTemplate = {
        label: editingTemplate.label, 
        dateColumn: editingTemplate.dateColumn,
        descriptionColumn: editingTemplate.descriptionColumn,
        bankAccountColumn: editingTemplate.bankAccountColumn,
        hasSingleAmountColumn: editingTemplate.hasSingleAmountColumn,
        amountColumn: editingTemplate.amountColumn ?? null,
        creditColumn: editingTemplate.creditColumn ?? null,
        debitColumn: editingTemplate.debitColumn ?? null,
        excludePatterns: [...(editingTemplate.excludePatterns || [])],
        dateFormat: editingTemplate.dateFormat
      };
      // Set local dialog state based on the template being edited
      setHasSingleAmount(editingTemplate.hasSingleAmountColumn);
    } else {
      // When creating, the state is already reset by openCreateTemplateDialog
      // Just ensure local state matches the potentially reset store state
      setHasSingleAmount(store.newTemplate.hasSingleAmountColumn);
    }
    // Reset validation errors whenever the dialog opens or the template changes
    setValidationErrors({});
    // Reset local exclude pattern input
    setExcludePattern(''); 

  }, [store, editingTemplate, open]); // store added as dependency

  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};
    
    // Validate label instead of name
    if (!store.newTemplate.label.trim()) {
      errors.name = "Template name is required"; // Keep error key 'name' for TextField
    }
    
    // Validate columns
    if (store.newTemplate.dateColumn < 0) {
      errors.dateColumn = "Date column must be a positive number";
    }
    
    if (store.newTemplate.descriptionColumn < 0) {
      errors.descriptionColumn = "Description column must be a positive number";
    }
    
    if (store.newTemplate.bankAccountColumn < 0) {
      errors.bankAccountColumn = "Bank account column must be a positive number";
    }
    
    if (hasSingleAmount) {
      // Check amount column if using single amount
      if (store.newTemplate.amountColumn === undefined || store.newTemplate.amountColumn === null || store.newTemplate.amountColumn < 0) {
        errors.amountColumn = "Amount column must be a positive number";
      }
    } else {
      // Check credit and debit columns if using separate columns
      if (store.newTemplate.creditColumn === undefined || store.newTemplate.creditColumn === null || store.newTemplate.creditColumn < 0) {
        errors.creditColumn = "Credit column must be a positive number";
      }
      
      // Check debit column, ensuring it's not null/undefined first
      if (store.newTemplate.debitColumn === undefined || store.newTemplate.debitColumn === null || store.newTemplate.debitColumn < 0) {
        errors.debitColumn = "Debit column must be a positive number";
      }
    }
    
    // Validate date format
    if (!store.newTemplate.dateFormat.trim()) {
      errors.dateFormat = "Date format is required";
    }
    
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }
    
    // Update template properties based on form state
    store.newTemplate.hasSingleAmountColumn = hasSingleAmount;
    
    if (editingTemplate) {
      // TODO: Implement template update when API is available
      console.log("Would update template:", store.newTemplate);
    } else {
      store.handleCreateTemplate();
    }
  };

  const handleAmountTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const isSingleAmount = event.target.value === 'single';
    setHasSingleAmount(isSingleAmount);
  };

  const handleAddExcludePattern = () => {
    if (excludePattern.trim()) {
      // Ensure excludePatterns is initialized
      if (!store.newTemplate.excludePatterns) {
        store.newTemplate.excludePatterns = [];
      }
      store.newTemplate.excludePatterns.push(excludePattern.trim());
      setExcludePattern('');
    }
  };

  const handleRemoveExcludePattern = (pattern: string) => {
    // Ensure excludePatterns exists before filtering
    store.newTemplate.excludePatterns = (store.newTemplate.excludePatterns || []).filter(
      (p: string) => p !== pattern // Add type :string
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    // Use setNewTemplateLabel action when name is 'label'
    if (name === 'label') {
      store.setNewTemplateLabel(value);
    } else if (name.includes('Column')) {
      // Handle all column inputs
      const numValue = parseInt(value, 10) || 0;
      
      switch (name) {
        case 'dateColumn':
          store.newTemplate.dateColumn = numValue;
          break;
        case 'descriptionColumn':
          store.newTemplate.descriptionColumn = numValue;
          break;
        case 'bankAccountColumn':
          store.newTemplate.bankAccountColumn = numValue;
          break;
        case 'amountColumn':
          store.newTemplate.amountColumn = numValue;
          break;
        case 'creditColumn':
          store.newTemplate.creditColumn = numValue;
          break;
        case 'debitColumn':
          store.newTemplate.debitColumn = numValue;
          break;
      }
    } else if (name === 'dateFormat') {
      store.newTemplate.dateFormat = value;
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {editingTemplate ? messages.editTemplateTitle : messages.createTemplateTitle}
      </DialogTitle>
      
      <DialogContent>
        <Box component="form" sx={{ mt: 1 }}>
          <Grid container spacing={2}>
            {/* Template Name */}
            <Grid size={{ xs: 12 }}>
              <TextField
                required
                fullWidth
                label={messages.templateNameLabel}
                name="label" // Change name to label
                value={store.newTemplate.label} // Use label
                onChange={handleInputChange}
                error={!!validationErrors.name} // Keep error key 'name'
                helperText={validationErrors.name}
              />
            </Grid>
            
            {/* Column Configuration */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle1" gutterBottom>
                Column Configuration
              </Typography>
            </Grid>
            
            {/* Column Inputs */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                required
                fullWidth
                type="number"
                label={messages.dateColumnLabel}
                name="dateColumn"
                value={store.newTemplate.dateColumn}
                onChange={handleInputChange}
                slotProps={{ input: { inputProps: { min: 0 } } }}
                error={!!validationErrors.dateColumn}
                helperText={validationErrors.dateColumn}
              />
            </Grid>
            
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                required
                fullWidth
                type="number"
                label={messages.descriptionColumnLabel}
                name="descriptionColumn"
                value={store.newTemplate.descriptionColumn}
                onChange={handleInputChange}
                slotProps={{ input: { inputProps: { min: 0 } } }}
                error={!!validationErrors.descriptionColumn}
                helperText={validationErrors.descriptionColumn}
              />
            </Grid>
            
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                required
                fullWidth
                type="number"
                label={messages.bankAccountColumnLabel}
                name="bankAccountColumn"
                value={store.newTemplate.bankAccountColumn}
                onChange={handleInputChange}
                slotProps={{ input: { inputProps: { min: 0 } } }}
                error={!!validationErrors.bankAccountColumn}
                helperText={validationErrors.bankAccountColumn}
              />
            </Grid>
            
            {/* Amount Configuration */}
            <Grid size={{ xs: 12 }}>
              <FormControl component="fieldset" sx={{ mt: 2 }}>
                <FormLabel component="legend">{messages.amountTypeLabel}</FormLabel>
                <RadioGroup
                  row
                  name="amountType"
                  value={hasSingleAmount ? 'single' : 'separate'}
                  onChange={handleAmountTypeChange}
                >
                  <FormControlLabel 
                    value="single" 
                    control={<Radio />} 
                    label={messages.singleAmountLabel} 
                  />
                  <FormControlLabel 
                    value="separate" 
                    control={<Radio />} 
                    label={messages.separateCreditsDebitsLabel} 
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
            
            {/* Conditional Amount Fields */}
            {hasSingleAmount ? (
              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  required
                  fullWidth
                  type="number"
                  label={messages.amountColumnLabel}
                  name="amountColumn"
                  value={store.newTemplate.amountColumn ?? 0}
                  onChange={handleInputChange}
                  slotProps={{ input: { inputProps: { min: 0 } } }}
                  error={!!validationErrors.amountColumn}
                  helperText={validationErrors.amountColumn}
                />
              </Grid>
            ) : (
              <>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    required
                    fullWidth
                    type="number"
                    label={messages.creditColumnLabel}
                    name="creditColumn"
                    value={store.newTemplate.creditColumn ?? 0}
                    onChange={handleInputChange}
                    slotProps={{ input: { inputProps: { min: 0 } } }}
                    error={!!validationErrors.creditColumn}
                    helperText={validationErrors.creditColumn}
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <TextField
                    required
                    fullWidth
                    type="number"
                    label={messages.debitColumnLabel}
                    name="debitColumn"
                    value={store.newTemplate.debitColumn ?? 0}
                    onChange={handleInputChange}
                    slotProps={{ input: { inputProps: { min: 0 } } }}
                    error={!!validationErrors.debitColumn}
                    helperText={validationErrors.debitColumn}
                  />
                </Grid>
              </>
            )}
            
            {/* Exclude Patterns */}
            <Grid size={{ xs: 12 }}>
              <Typography variant="subtitle1" gutterBottom>
                {messages.excludePatternsLabel}
              </Typography>
              <TextField
                fullWidth
                label="Add Pattern to Exclude"
                value={excludePattern}
                onChange={(e) => setExcludePattern(e.target.value)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton 
                        edge="end" 
                        onClick={handleAddExcludePattern}
                        disabled={!excludePattern.trim()}
                      >
                        <AddIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && excludePattern.trim()) {
                    e.preventDefault();
                    handleAddExcludePattern();
                  }
                }}
              />
            </Grid>
            
            {/* Display Exclude Patterns */}
            {(store.newTemplate.excludePatterns?.length ?? 0) > 0 && (
              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                  {(store.newTemplate.excludePatterns || []).map((pattern: string, index: number) => (
                    <Chip
                      key={index}
                      label={pattern}
                      onDelete={() => handleRemoveExcludePattern(pattern)}
                      deleteIcon={<DeleteIcon />}
                    />
                  ))}
                </Box>
              </Grid>
            )}
            
            {/* Date Format Input */}
            <Grid size={{ xs: 12, sm: 4 }}>
              <TextField
                required
                fullWidth
                label={messages.dateFormatLabel}
                name="dateFormat"
                value={store.newTemplate.dateFormat}
                onChange={handleInputChange}
                error={!!validationErrors.dateFormat}
                helperText={validationErrors.dateFormat}
              />
            </Grid>
          </Grid>
        </Box>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={onClose}>
          {messages.cancel}
        </Button>
        <Button onClick={handleSubmit} variant="contained">
          {editingTemplate ? 'Update' : messages.create}
        </Button>
      </DialogActions>
    </Dialog>
  );
});

export default CreateTemplateDialog; 