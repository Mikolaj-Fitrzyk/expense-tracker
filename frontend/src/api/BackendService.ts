import axios from "axios";
import {
  Category,
  ImportTemplate,
  Group,
  UploadResponse,
  CreateGroupRequest,
  CreateCategoryRequest,
  UpdateGroupRequest,
  UpdateCategoryRequest,
  Transaction,
  UploadRequest,
  SubmitRequest,
  CreateTemplateRequest,
} from "../types";
import { 
  UploadResponseType,
  TemplateResponseType,
  CategoryResponseType,
  GroupResponseType
} from "../../../shared/src/validation";
import { 
  adaptUploadResponse, 
  adaptTemplate, 
  adaptCategory, 
  adaptGroup,
  adaptTransactionForSubmit 
} from "./typeAdapters";

// Base URL for API
const baseUrl = "http://localhost:3001/api";

// API Functions
export const fetchGroups = async (): Promise<Group[]> => {
  const sharedResponse: GroupResponseType[] = await get("/groups");
  return sharedResponse.map(adaptGroup);
};

export const fetchGroup = async (id: number): Promise<Group> => {
  const sharedResponse: GroupResponseType = await get(`/groups/${id}`);
  return adaptGroup(sharedResponse);
};

export const createGroup = async (
  request: CreateGroupRequest,
): Promise<Group> => {
  const sharedResponse: GroupResponseType = await post("/groups", request);
  return adaptGroup(sharedResponse);
};

export const updateGroup = async (
  id: number,
  request: UpdateGroupRequest,
): Promise<Group> => {
  const sharedResponse: GroupResponseType = await patch(`/groups/${id}`, request);
  return adaptGroup(sharedResponse);
};

export const fetchCategories = async (): Promise<Category[]> => {
  const sharedResponse: CategoryResponseType[] = await get("/categories");
  // We need groups to properly adapt categories
  const groups = await fetchGroups();
  const groupMap = new Map(groups.map(g => [g.id, g]));
  return sharedResponse.map(cat => adaptCategory(cat, groupMap.get(cat.groupId)));
};

export const fetchCategory = async (id: number): Promise<Category> => {
  const sharedResponse: CategoryResponseType = await get(`/categories/${id}`);
  return adaptCategory(sharedResponse);
};

export const createCategory = async (
  request: CreateCategoryRequest,
): Promise<Category> => {
  const sharedResponse: CategoryResponseType = await post("/categories", request);
  return adaptCategory(sharedResponse);
};

export const updateCategory = async (
  id: number,
  request: UpdateCategoryRequest,
): Promise<Category> => {
  const sharedResponse: CategoryResponseType = await patch(`/categories/${id}`, request);
  return adaptCategory(sharedResponse);
};

export const fetchTemplates = async (): Promise<ImportTemplate[]> => {
  const sharedResponse: TemplateResponseType[] = await get("/templates");
  return sharedResponse.map(adaptTemplate);
};

export const fetchTemplate = async (id: number): Promise<ImportTemplate> => {
  const sharedResponse: TemplateResponseType = await get(`/templates/${id}`);
  return adaptTemplate(sharedResponse);
};

export const createTemplate = async (
  request: CreateTemplateRequest,
): Promise<ImportTemplate> => {
  const sharedResponse: TemplateResponseType = await post("/templates", request);
  return adaptTemplate(sharedResponse);
};

export const uploadFile = async (
  request: UploadRequest,
): Promise<UploadResponse> => {
  const formData = new FormData();
  formData.append("file", request.file);
  formData.append("templateId", String(request.template.id));
  const sharedResponse: UploadResponseType = await post("/upload", formData);
  return adaptUploadResponse(sharedResponse);
};

export const submitMatchedTransactions = async (
  request: SubmitRequest,
): Promise<Transaction[]> => {
  // Convert frontend transactions to shared format
  const sharedRequest = {
    categorised: request.categorised.map(adaptTransactionForSubmit)
  };
  await post("/submit", sharedRequest);
  // For now, return the original transactions since the upload flow expects them
  // TODO: We might want to adapt the backend response if needed
  return request.categorised;
};

export const fetchTransactions = async (): Promise<Transaction[]> => 
  get("/transactions");

export const fetchTransactionsByDateRange = async (
  from: Date,
  to: Date
): Promise<Transaction[]> => {
  // Format dates to YYYY-MM-DD for the API
  const fromStr = from.toISOString().split('T')[0];
  const toStr = to.toISOString().split('T')[0];
  
  return get("/transactions", { from: fromStr, to: toStr });
};

// Error handling function
const handleError = (error: any): void => {
  console.error("API call failed: ", error);
  // Here you can add more sophisticated error handling, like logging or alerts
};

// Generic GET request function
const get = async (endpoint: string, params = {}): Promise<any> => {
  console.log(`API GET: ${endpoint}`, { params });
  
  try {
    const res = await axios.get(`${baseUrl}${endpoint}`, { params });
    console.log(`API GET Response: ${endpoint}`, res.data);
    return res.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

// Generic POST request function
const post = async (
  endpoint: string,
  data: any,
  headers: Record<string, string> = {},
): Promise<any> => {
  console.log(`API POST: ${endpoint}`, { data, headers });
  
  try {
    const res = await axios.post(`${baseUrl}${endpoint}`, data, {
      headers: headers,
    });
    console.log(`API POST Response: ${endpoint}`, res.data);
    return res.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};

// Generic PATCH request function
const patch = async (
  endpoint: string,
  data: any,
  headers: Record<string, string> = {},
): Promise<any> => {
  console.log(`API PATCH: ${endpoint}`, { data, headers });
  
  try {
    const res = await axios.patch(`${baseUrl}${endpoint}`, data, {
      headers: headers,
    });
    console.log(`API PATCH Response: ${endpoint}`, res.data);
    return res.data;
  } catch (error) {
    handleError(error);
    throw error;
  }
};
