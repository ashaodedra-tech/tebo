// Query Parameters Types
export interface ListQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  [key: string]: any;
}

// Build query parameters, removing undefined values
export const buildParams = (params: ListQueryParams): Record<string, any> => {
  const cleanedParams: Record<string, any> = {};
  
  Object.keys(params).forEach(key => {
    const value = params[key];
    if (value !== undefined && value !== null && value !== '') {
      cleanedParams[key] = value;
    }
  });
  
  return cleanedParams;
};

















