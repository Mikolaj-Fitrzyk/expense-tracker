import { db } from './client';

// ===========================================
// CATEGORY REPOSITORY METHODS
// ===========================================

export const categoryRepository = {
  /**
   * Get all categories for a specific user
   */
  async getCategoriesByUserId(userId: number) {
    return await db.transactionCategory.findMany({
      where: { userId },
      include: {
        group: true,
      },
      orderBy: {
        name: 'asc'
      }
    });
  },

  /**
   * Get a single category by ID (user-scoped for security)
   */
  async getCategoryByIdAndUserId(id: number, userId: number) {
    return await db.transactionCategory.findFirst({
      where: { 
        id,
        userId 
      },
      include: {
        group: true,
      }
    });
  },

  /**
   * Create a new category
   */
  async createCategory(data: {
    userId: number;
    groupId: number;
    name: string;
    type: string;
  }) {
    return await db.transactionCategory.create({
      data,
      include: {
        group: true,
      }
    });
  },

  /**
   * Update a category (user-scoped for security)
   */
  async updateCategory(id: number, userId: number, data: { name: string }) {
    // First verify the category exists and belongs to the user
    const existingCategory = await db.transactionCategory.findFirst({
      where: { id, userId }
    });
    
    if (!existingCategory) {
      return null; // Category doesn't exist or doesn't belong to user
    }

    // Now update the category
    return await db.transactionCategory.update({
      where: { id },
      data,
      include: {
        group: true,
      }
    });
  },

  /**
   * Check if category exists and belongs to user
   */
  async categoryExistsForUser(id: number, userId: number): Promise<boolean> {
    const category = await db.transactionCategory.findFirst({
      where: { 
        id, 
        userId 
      },
      select: { id: true }
    });
    return !!category;
  }
};

// ===========================================
// GROUP REPOSITORY METHODS
// ===========================================

export const groupRepository = {
  /**
   * Get all groups for a specific user with category count
   */
  async getGroupsByUserId(userId: number) {
    return await db.transactionGroup.findMany({
      where: { userId },
      include: {
        _count: {
          select: {
            categories: true
          }
        }
      },
      orderBy: {
        name: 'asc'
      }
    });
  },

  /**
   * Get a group by ID and user ID with categories included
   */
  async getGroupByIdAndUserId(groupId: number, userId: number) {
    return await db.transactionGroup.findFirst({
      where: { id: groupId, userId },
      include: {
        categories: true,
      }
    });
  },

  /**
   * Create a new group
   */
  async createGroup(data: { userId: number; name: string }) {
    return await db.transactionGroup.create({
      data,
      include: {
        _count: {
          select: {
            categories: true
          }
        }
      }
    });
  },

  /**
   * Update a group (user-scoped for security)
   */
  async updateGroup(id: number, userId: number, data: { name: string }) {
    // First verify the group exists and belongs to the user
    const existingGroup = await db.transactionGroup.findFirst({
      where: { id, userId }
    });
    
    if (!existingGroup) {
      return null; // Group doesn't exist or doesn't belong to user
    }

    // Now update the group
    return await db.transactionGroup.update({
      where: { id },
      data,
      include: {
        _count: {
          select: {
            categories: true
          }
        }
      }
    });
  },

  /**
   * Check if group exists and belongs to user
   */
  async groupExistsForUser(groupId: number, userId: number): Promise<boolean> {
    const group = await db.transactionGroup.findFirst({
      where: { id: groupId, userId },
      select: { id: true }
    });
    return !!group;
  }
};

// ===========================================
// TRANSACTION REPOSITORY METHODS
// ===========================================

export const transactionRepository = {
  /**
   * Get transactions for a user with optional date filtering
   */
  async getTransactionsByUserId(
    userId: number, 
    options?: { 
      startDate?: Date; 
      endDate?: Date; 
    }
  ) {
    const whereClause: any = { userId };
    
    if (options?.startDate && options?.endDate) {
      whereClause.transactionDate = {
        gte: options.startDate,
        lte: options.endDate,
      };
    }

    return await db.transaction.findMany({
      where: whereClause,
      include: {
        template: true,
        match: {
          include: {
            category: {
              include: {
                group: true
              }
            }
          }
        }
      },
      orderBy: {
        transactionDate: 'desc'
      }
    });
  },

  /**
   * Get a single transaction by ID (user-scoped for security)
   */
  async getTransactionByIdAndUserId(id: number, userId: number) {
    return await db.transaction.findFirst({
      where: { 
        id,
        userId 
      },
      include: {
        template: true,
        match: {
          include: {
            category: {
              include: {
                group: true
              }
            }
          }
        }
      }
    });
  }
};

// ===========================================
// TEMPLATE REPOSITORY METHODS
// ===========================================

export const templateRepository = {
  /**
   * Get all templates for a specific user
   */
  async getTemplatesByUserId(userId: number) {
    return await db.importTemplate.findMany({
      where: { userId },
      orderBy: {
        name: 'asc'
      }
    });
  },

  /**
   * Get a single template by ID (user-scoped for security)
   */
  async getTemplateByIdAndUserId(id: number, userId: number) {
    return await db.importTemplate.findFirst({
      where: { 
        id,
        userId 
      }
    });
  },

  /**
   * Create a new template
   */
  async createTemplate(data: {
    userId: number;
    name: string;
    dateColumn: number;
    descriptionColumn: number;
    bankAccountColumn: number;
    amountColumn?: number;
    creditColumn?: number;
    debitColumn?: number;
    hasSingleAmountColumn: boolean;
    dateFormat: string;
    excludePatterns: string[];
  }) {
    return await db.importTemplate.create({
      data
    });
  }
};

// ===========================================
// TRANSACTION MATCH REPOSITORY METHODS
// ===========================================

export const transactionMatchRepository = {
  /**
   * Find existing transaction with exact match key (for pattern matching)
   */
  async findByMatchKey(matchKey: string, userId: number) {
    return await db.transaction.findFirst({
      where: { 
        matchKey,
        userId 
      },
      include: {
        match: {
          include: {
            category: {
              include: {
                group: true
              }
            }
          }
        }
      }
    });
  },

  /**
   * Create or get existing match pattern
   */
  async getOrCreateMatch(userId: number, categoryId: number, words: string) {
    // Try to find existing match
    const existingMatch = await db.transactionMatch.findFirst({
      where: {
        userId,
        categoryId,
        words
      },
      include: {
        category: {
          include: {
            group: true
          }
        }
      }
    });

    if (existingMatch) {
      return existingMatch;
    }

    // Create new match if doesn't exist
    return await db.transactionMatch.create({
      data: {
        userId,
        categoryId,
        words
      },
      include: {
        category: {
          include: {
            group: true
          }
        }
      }
    });
  },

  /**
   * Create multiple transactions in bulk
   */
  async createManyTransactions(transactions: {
    userId: number;
    transactionDate: Date;
    value: number;
    currency: string;
    description: string;
    matchKey: string;  
    bankAccount: string;
    templateId: number;
    matchId: number;
  }[]) {
    const result = await db.transaction.createMany({
      data: transactions
    });
    
    // Return the created transaction IDs (Prisma doesn't return them from createMany)
    const lastTransaction = await db.transaction.findFirst({
      where: { userId: transactions[0].userId },
      orderBy: { id: 'desc' }
    });
    
    if (!lastTransaction) return [];
    
    // Get the range of IDs that were just created
    const startId = lastTransaction.id - transactions.length + 1;
    const endId = lastTransaction.id;
    
    return Array.from({ length: transactions.length }, (_, i) => startId + i);
  },

  /**
   * Get transactions by IDs (for returning results after submit)
   */
  async getTransactionsByIds(ids: number[], userId: number) {
    return await db.transaction.findMany({
      where: {
        id: { in: ids },
        userId
      },
      include: {
        template: true,
        match: {
          include: {
            category: {
              include: {
                group: true
              }
            }
          }
        }
      }
    });
  }
}; 