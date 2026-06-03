import React, { useMemo } from 'react';
import { observer } from 'mobx-react';
import { Box, Typography, useTheme } from '@mui/material';
import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import { DataVisualizationStore } from '../data_visualization_presenter';
import { getCurrencySymbol } from '../utils';

// Type definitions
interface TreemapViewProps {
  store: DataVisualizationStore;
}

interface TreemapItem {
  name: string;
  size: number;
  value: number;
  currencySymbol: string;
  color?: string;
  group?: string;
  children?: TreemapItem[];
}

// Utility functions
/**
 * Prepares data for treemap from the store's categorized data
 */
const prepareTreemapData = (store: DataVisualizationStore): TreemapItem[] => {
  // Create a root node
  const rootData: TreemapItem = {
    name: 'All Expenses',
    size: 0,
    value: 0,
    currencySymbol: '$',
    children: []
  };
  
  // Calculate the total expense for sizing
  let totalExpense = 0;
  store.categorizedData.forEach(groupData => {
    totalExpense += groupData.summary.expense;
  });
  
  // Skip processing if no expenses
  if (totalExpense === 0) return [];
  
  rootData.size = totalExpense;
  rootData.value = totalExpense;
  
  // Define color palette based on theme
  const theme = useTheme();
  const baseColors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.error.main,
    theme.palette.warning.main,
    theme.palette.info.main,
    theme.palette.success.main,
    '#9c27b0', // purple
    '#ff9800', // orange
    '#795548', // brown
    '#607d8b', // blue-grey
  ];
  
  // Process groups and their categories
  const groups = Array.from(store.categorizedData.values());
  
  // Sort groups by expense total descending
  groups.sort((a, b) => b.summary.expense - a.summary.expense);
  
  groups.forEach((groupData, groupIndex) => {
    // Skip groups with no expenses
    if (groupData.summary.expense === 0) return;
    
    // Determine group color
    const groupColor = baseColors[groupIndex % baseColors.length];
    
    // Find currency symbol from first transaction
    let currencySymbol = '$';
    for (const catData of groupData.categories.values()) {
      if (catData.transactions.length > 0) {
        currencySymbol = getCurrencySymbol(catData.transactions[0].currency);
        break;
      }
    }
    
    // Create group item
    const groupItem: TreemapItem = {
      name: groupData.group.label || 'Ungrouped',
      size: groupData.summary.expense,
      value: groupData.summary.expense,
      currencySymbol,
      color: groupColor,
      children: []
    };
    
    // Process categories within the group
    const categories = Array.from(groupData.categories.values());
    
    // Sort categories by expense total descending
    categories.sort((a, b) => b.summary.expense - a.summary.expense);
    
    categories.forEach(catData => {
      // Skip non-expense categories or those with no expenses
      if (catData.category.type !== 'EXPENSE' || catData.summary.expense === 0) return;
      
      // Get currency symbol from first transaction
      const catCurrencySymbol = catData.transactions.length > 0
        ? getCurrencySymbol(catData.transactions[0].currency)
        : currencySymbol;
      
      // Create category item
      const categoryItem: TreemapItem = {
        name: catData.category.label || 'Uncategorized',
        size: catData.summary.expense,
        value: catData.summary.expense,
        currencySymbol: catCurrencySymbol,
        group: groupItem.name,
        // Derive a lighter shade of the group color
        color: adjustColor(groupColor, 0.8)
      };
      
      // Add to group's children
      groupItem.children!.push(categoryItem);
    });
    
    // Only add groups with at least one valid category
    if (groupItem.children!.length > 0) {
      rootData.children!.push(groupItem);
    }
  });
  
  return rootData.children!;
};

/**
 * Adjusts a color's lightness
 * @param color Hex color
 * @param factor Lightness factor (>1 for lighter, <1 for darker)
 */
const adjustColor = (color: string, factor: number) => {
  // Parse the hex color into RGB
  const h = color.substring(1, 7);
  const rgb = parseInt(h, 16);
  const r = (rgb >> 16) & 0xff;
  const g = (rgb >> 8) & 0xff;
  const b = rgb & 0xff;
  
  // Adjust the lightness
  const newR = Math.min(255, Math.round(r * factor));
  const newG = Math.min(255, Math.round(g * factor));
  const newB = Math.min(255, Math.round(b * factor));
  
  // Convert back to hex
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
};

// Custom content for the treemap rectangles
const CustomTreemapContent = ({ 
  root, 
  depth, 
  x, 
  y, 
  width, 
  height, 
  index, 
  colors, 
  name, 
  value, 
  currencySymbol
}: any) => {
  // Skip rendering for items that are too small
  if (width < 30 || height < 30) return null;
  
  const item = root.children[index];
  const color = item.color || colors[index % colors.length];
  const fontSize = width < 100 ? 10 : 12;
  
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{
          fill: color,
          stroke: '#fff',
          strokeWidth: 2,
          strokeOpacity: 1,
        }}
      />
      <text
        x={x + width / 2}
        y={y + height / 2 - 8}
        textAnchor="middle"
        fill="#fff"
        fontSize={fontSize}
        fontWeight="bold"
      >
        {name}
      </text>
      <text
        x={x + width / 2}
        y={y + height / 2 + 8}
        textAnchor="middle"
        fill="#fff"
        fontSize={fontSize}
      >
        {currencySymbol}{value.toFixed(2)}
      </text>
    </g>
  );
};

// Custom tooltip for the treemap
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <Box sx={{ bgcolor: 'background.paper', p: 2, borderRadius: 1, boxShadow: 2 }}>
        {data.group && (
          <Typography variant="body2" color="text.secondary">
            Group: {data.group}
          </Typography>
        )}
        <Typography variant="body1">{data.name}</Typography>
        <Typography variant="body1" fontWeight="bold">
          {data.currencySymbol}{data.value.toFixed(2)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {((data.value / data.root?.value) * 100).toFixed(1)}% of total
        </Typography>
      </Box>
    );
  }
  return null;
};

const TreemapView = observer(({ store }: TreemapViewProps) => {
  // Prepare data with useMemo for performance
  const data = useMemo(() => prepareTreemapData(store), [store.categorizedData]);
  
  // Get theme colors
  const theme = useTheme();
  const colors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.error.main,
    theme.palette.warning.main,
    theme.palette.info.main,
    theme.palette.success.main,
  ];
  
  // Handle empty data
  if (data.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          No expense data available for the selected period.
        </Typography>
      </Box>
    );
  }
  
  return (
    <Box sx={{ height: 550, width: '100%' }}>
      <ResponsiveContainer width="100%" height="100%">
        <Treemap
          data={data}
          dataKey="size"
          aspectRatio={4/3}
          stroke="#ffffff"
          content={<CustomTreemapContent colors={colors} />}
        >
          <Tooltip content={<CustomTooltip />} />
        </Treemap>
      </ResponsiveContainer>
    </Box>
  );
});

export default TreemapView; 