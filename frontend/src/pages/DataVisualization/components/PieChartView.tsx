import React, { useState, useMemo } from 'react';
import { observer } from 'mobx-react';
import { Box, ToggleButton, ToggleButtonGroup, Typography, Paper, useTheme } from '@mui/material';
import Grid from '@mui/material/Grid2';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { DataVisualizationStore } from '../data_visualization_presenter';

// -------------------- Type Definitions --------------------
interface PieChartViewProps {
  store: DataVisualizationStore;
}

/**
 * Chart-ready data format for categories and groups
 */
interface ChartItem {
  name: string;
  value: number;
  currencySymbol: string;
  percentage?: number;
  group?: string;
  color?: string;
}

/**
 * Structure for hierarchical view data
 */
interface HierarchicalData {
  groups: ChartItem[];
  categories: ChartItem[];
}

// -------------------- Color Utility Functions --------------------
/**
 * Generates an array of distinct colors for chart elements
 */
const generateColors = (count: number) => {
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
  
  return Array(count).fill(0).map((_, i) => {
    const baseIndex = i % baseColors.length;
    const variant = Math.floor(i / baseColors.length);
    return baseColors[baseIndex] + (variant > 0 ? (variant * 30) : '');
  });
};

/**
 * Generates a lighter shade of a color for subcategories
 */
const generateCategoryColor = (groupColor: string, index: number, total: number) => {
  // Parse the hex color into RGB components
  const h = groupColor.substring(1, 7);
  const rgb = parseInt(h, 16);
  const r = (rgb >> 16) & 0xff;
  const g = (rgb >> 8) & 0xff;
  const b = rgb & 0xff;
  
  // Calculate a lightness adjustment based on category position
  const lightnessAdjust = 0.6 + (0.3 * (index / total));
  
  // Apply the lightness adjustment to each component
  const newR = Math.min(255, Math.round(r * lightnessAdjust));
  const newG = Math.min(255, Math.round(g * lightnessAdjust));
  const newB = Math.min(255, Math.round(b * lightnessAdjust));
  
  // Convert back to hex
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
};

/**
 * Gets currency symbol from currency code
 */
const getCurrencySymbol = (currencyCode: string): string => {
  switch(currencyCode?.toUpperCase()) {
    case 'USD': return '$';
    case 'AUD': return '$';
    case 'EUR': return '€';
    case 'GBP': return '£';
    case 'JPY': return '¥';
    default: return currencyCode || '$';
  }
};

// -------------------- Data Processing Functions --------------------
/**
 * Extracts category data from the store's categorized data
 */
const prepareCategoryData = (store: DataVisualizationStore): ChartItem[] => {
  const categories: ChartItem[] = [];
  let totalExpense = 0;
  
  // Extract categories with their expense values
  store.categorizedData.forEach(groupData => {
    totalExpense += groupData.summary.expense;
    
    groupData.categories.forEach(catData => {
      // Skip non-expense categories
      if (catData.category.type !== 'EXPENSE' || catData.summary.expense === 0) return;
      
      // Get the currency from the first transaction (if any)
      const currencySymbol = catData.transactions.length > 0 
        ? getCurrencySymbol(catData.transactions[0].currency) 
        : '$';
      
      categories.push({
        name: catData.category.label || 'Uncategorized',
        value: catData.summary.expense,
        currencySymbol,
      });
    });
  });
  
  // Calculate percentages and sort
  categories.forEach(cat => {
    cat.percentage = totalExpense > 0 ? (cat.value / totalExpense) * 100 : 0;
  });
  
  // Return all categories sorted by value (largest first)
  return categories.sort((a, b) => b.value - a.value);
};

/**
 * Extracts group data from the store's categorized data
 */
const prepareGroupData = (store: DataVisualizationStore): ChartItem[] => {
  const groups: ChartItem[] = [];
  let totalExpense = 0;
  
  // Extract groups with their expense totals
  store.categorizedData.forEach(groupData => {
    // Skip groups with no expenses
    if (groupData.summary.expense === 0) return;
    
    totalExpense += groupData.summary.expense;
    
    // Find a transaction to get the currency
    let currencySymbol = '$';
    for (const catData of groupData.categories.values()) {
      if (catData.transactions.length > 0) {
        currencySymbol = getCurrencySymbol(catData.transactions[0].currency);
        break;
      }
    }
    
    groups.push({
      name: groupData.group.label || 'Ungrouped',
      value: groupData.summary.expense,
      currencySymbol,
    });
  });
  
  // Calculate percentages
  groups.forEach(group => {
    group.percentage = totalExpense > 0 ? (group.value / totalExpense) * 100 : 0;
  });
  
  return groups.sort((a, b) => b.value - a.value);
};

/**
 * Prepares hierarchical data for the dual-ring chart
 */
const prepareHierarchicalData = (store: DataVisualizationStore): HierarchicalData => {
  // Get group data first
  const groups = prepareGroupData(store);
  const colors = generateColors(groups.length);
  
  // Assign colors to groups
  const groupColors: Record<string, string> = {};
  groups.forEach((group, index) => {
    const color = colors[index % colors.length];
    group.color = color;
    groupColors[group.name] = color;
  });
  
  // Calculate total expense across all groups for percentage calculation
  const totalExpense = groups.reduce((sum, g) => sum + g.value, 0);
  
  // Process categories with references to their groups
  const allCategories: ChartItem[] = [];
  
  // Process each group's categories
  store.categorizedData.forEach(groupData => {
    const groupName = groupData.group.label || 'Ungrouped';
    const groupColor = groupColors[groupName];
    
    // Skip groups with no expenses or no assigned color
    if (groupData.summary.expense === 0 || !groupColor) return;
    
    // Collect and process all categories for this group
    const groupCategories: ChartItem[] = [];
    
    groupData.categories.forEach(catData => {
      if (catData.category.type !== 'EXPENSE' || catData.summary.expense === 0) return;
      
      groupCategories.push({
        name: catData.category.label || 'Uncategorized',
        value: catData.summary.expense,
        currencySymbol: catData.transactions.length > 0 
          ? getCurrencySymbol(catData.transactions[0].currency) 
          : '$',
        group: groupName,
        // Calculate percentage of TOTAL expense, not just group expense
        percentage: (catData.summary.expense / totalExpense) * 100
      });
    });
    
    // Sort categories by value
    groupCategories.sort((a, b) => b.value - a.value);
    
    // Assign colors to categories based on their group color
    groupCategories.forEach((cat, idx) => {
      cat.color = generateCategoryColor(groupColor, idx, groupCategories.length);
      allCategories.push(cat);
    });
  });
  
  return { 
    groups, 
    // Sort categories to ensure they appear in the same order as groups
    categories: allCategories.sort((a, b) => {
      // First sort by group order (based on group value)
      const groupOrderA = groups.findIndex(g => g.name === a.group);
      const groupOrderB = groups.findIndex(g => g.name === b.group);
      if (groupOrderA !== groupOrderB) return groupOrderA - groupOrderB;
      
      // Within same group, sort by value (descending)
      return b.value - a.value;
    })
  };
};

// -------------------- Chart Components --------------------
/**
 * Custom tooltip for hover information
 */
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <Paper sx={{ p: 2, boxShadow: 2 }}>
        {data.group && (
          <Typography variant="body2" color="text.secondary">
            Group: {data.group}
          </Typography>
        )}
        <Typography variant="body2">{data.name}</Typography>
        <Typography variant="body1" fontWeight="bold">
          {data.currencySymbol}{data.value.toFixed(2)}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {data.percentage?.toFixed(1)}% of total
        </Typography>
      </Paper>
    );
  }
  return null;
};

/**
 * View type selector component
 */
const ViewSelector = ({ viewType, handleViewChange }: { 
  viewType: string; 
  handleViewChange: (event: React.MouseEvent<HTMLElement>, newView: string | null) => void 
}) => (
  <Box sx={{ mb: 2 }}>
    <ToggleButtonGroup
      value={viewType}
      exclusive
      onChange={handleViewChange}
      size="small"
      fullWidth
    >
      <ToggleButton value="hierarchical">Hierarchical</ToggleButton>
      <ToggleButton value="category">By Category</ToggleButton>
      <ToggleButton value="group">By Group</ToggleButton>
    </ToggleButtonGroup>
  </Box>
);

/**
 * Chart component that renders the appropriate pie chart based on view type
 */
const Chart = ({ viewType, data, colors, theme }: { 
  viewType: string; 
  data: any; 
  colors: string[];
  theme: any;
}) => (
  <Box sx={{ height: 500, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <ResponsiveContainer width="100%" height="100%">
      <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
        {viewType === 'hierarchical' ? (
          <>
            {/* Inner ring - Groups */}
            <Pie
              data={data.groups}
              cx="50%"
              cy="50%"
              innerRadius={90}
              outerRadius={140}
              paddingAngle={0}
              dataKey="value"
            >
              {data.groups.map((entry: ChartItem, index: number) => (
                <Cell key={`group-cell-${index}`} fill={entry.color || colors[index % colors.length]} />
              ))}
            </Pie>
            
            {/* Outer ring - Categories */}
            <Pie
              data={data.categories}
              cx="50%"
              cy="50%"
              innerRadius={150}
              outerRadius={230}
              paddingAngle={0}
              dataKey="value"
            >
              {data.categories.map((entry: ChartItem) => (
                <Cell key={`category-cell-${entry.name}`} fill={entry.color || colors[0]} />
              ))}
            </Pie>
          </>
        ) : (
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={230}
            fill={theme.palette.primary.main}
            dataKey="value"
          >
            {data.map((_entry: ChartItem, index: number) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
        )}
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  </Box>
);

// -------------------- Legend Components --------------------
/**
 * Legend item for category or group
 */
const LegendItem = ({ item, color }: { item: ChartItem; color: string }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
    <Box sx={{ width: 16, height: 16, backgroundColor: color, mr: 1, borderRadius: '2px' }} />
    <Typography variant="body2" sx={{ flexGrow: 1, mr: 2 }}>
      {item.name}
    </Typography>
    <Typography variant="body2" fontWeight="medium">
      {item.currencySymbol}{item.value.toFixed(2)}
    </Typography>
  </Box>
);

/**
 * Nested category item for hierarchical view
 */
const NestedCategoryItem = ({ category }: { category: ChartItem }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
    <Box sx={{ 
      width: 12, 
      height: 12, 
      backgroundColor: category.color, 
      mr: 1, 
      borderRadius: '2px',
      opacity: 0.7 
    }} />
    <Typography variant="body2" sx={{ flexGrow: 1, fontSize: '0.875rem', mr: 2 }}>
      {category.name}
    </Typography>
    <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
      {category.currencySymbol}{category.value.toFixed(2)}
    </Typography>
  </Box>
);

/**
 * Group with its nested categories for hierarchical view
 */
const GroupWithCategories = ({ group, categories }: { 
  group: ChartItem; 
  categories: ChartItem[] 
}) => (
  <Box key={group.name} sx={{ mb: 2 }}>
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
      <Box sx={{ width: 16, height: 16, backgroundColor: group.color, mr: 1, borderRadius: '2px' }} />
      <Typography variant="body2" sx={{ flexGrow: 1, fontWeight: 'bold', mr: 2 }}>
        {group.name}
      </Typography>
      <Typography variant="body2" fontWeight="medium">
        {group.currencySymbol}{group.value.toFixed(2)}
      </Typography>
    </Box>
    
    <Box sx={{ ml: 4 }}>
      {categories
        .filter(cat => cat.group === group.name)
        .sort((a, b) => b.value - a.value)
        .map(category => (
          <NestedCategoryItem 
            key={`${group.name}-${category.name}`} 
            category={category} 
          />
        ))}
    </Box>
  </Box>
);

/**
 * Main legend component that adapts to the current view type
 */
const Legend = ({ viewType, data, colors }: { 
  viewType: string; 
  data: any; 
  colors: string[] 
}) => (
  <Box sx={{ mt: 2, maxHeight: 450, overflow: 'auto' }}>
    {viewType === 'hierarchical' ? (
      data.groups.map((group: ChartItem) => (
        <GroupWithCategories 
          key={group.name} 
          group={group} 
          categories={data.categories} 
        />
      ))
    ) : (
      data.map((entry: ChartItem, index: number) => (
        <LegendItem 
          key={entry.name} 
          item={entry} 
          color={entry.color || colors[index % colors.length]} 
        />
      ))
    )}
  </Box>
);

// -------------------- Main Component --------------------
/**
 * Main PieChartView component that displays expense data in pie chart format
 */
const PieChartView = observer(({ store }: PieChartViewProps) => {
  // View type state (hierarchical, category, or group)
  const [viewType, setViewType] = useState('hierarchical');
  const theme = useTheme();
  
  // Handler for view type changes
  const handleViewChange = (
    _event: React.MouseEvent<HTMLElement>,
    newView: string | null,
  ) => {
    if (newView !== null) {
      setViewType(newView);
    }
  };
  
  // Prepare the data based on selected view type (using useMemo for performance)
  const { data, colors } = useMemo(() => {
    let chartData, colorSet;
    
    if (viewType === 'hierarchical') {
      chartData = prepareHierarchicalData(store);
      colorSet = chartData.groups.map(g => g.color || '');
    } else {
      chartData = viewType === 'category' 
        ? prepareCategoryData(store) 
        : prepareGroupData(store);
      colorSet = generateColors(chartData.length);
    }
    
    return { data: chartData, colors: colorSet };
  }, [store.categorizedData, viewType]);
  
  // Handle empty data case
  const isEmpty = (
    (Array.isArray(data) && data.length === 0) || 
    (viewType === 'hierarchical' && 'groups' in data && data.groups.length === 0)
  );
  
  if (isEmpty) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          No expense data available for the selected period.
        </Typography>
      </Box>
    );
  }
  
  return (
    <Box>
      <Grid 
        container 
        spacing={2} 
        sx={{ 
          display: 'flex',
          alignItems: 'flex-start',
          position: 'relative',
          minHeight: 550
        }}
      >
        {/* Legend section */}
        <Grid 
          size={{xs: 12, md: 4}}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%'
          }}
        >
          <ViewSelector viewType={viewType} handleViewChange={handleViewChange} />
          
          <Typography variant="h6" gutterBottom>
            Expense Breakdown
          </Typography>
          
          <Legend viewType={viewType} data={data} colors={colors} />
        </Grid>
        
        {/* Chart section */}
        <Grid 
          size={{xs: 12, md: 8}}
          sx={{
            position: 'absolute',
            right: 0,
            width: '66.66%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            '@media (max-width: 899px)': {
              position: 'relative',
              width: '100%',
              marginTop: 2
            }
          }}
        >
          <Chart 
            viewType={viewType} 
            data={data} 
            colors={colors} 
            theme={theme} 
          />
        </Grid>
      </Grid>
    </Box>
  );
});

export default PieChartView; 