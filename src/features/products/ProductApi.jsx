import { axiosi } from "../../config/axios";

export const addProduct = async (data) => {
  try {
    const res = await axiosi.post("/products", data);
    return res.data;
  } catch (error) {
    throw error.response.data;
  }
};
export const fetchProducts = async ({ pagination, sort, filters, user,search }) => {
  let queryString = "";
  if (search) queryString += `search=${encodeURIComponent(search)}&`;

  if (filters.category) {
    filters.category.forEach(category => {
      queryString += `category=${category}&`;
    });
  }

  if (pagination) {
    queryString += `page=${pagination.page}&limit=${pagination.limit}&`;
  }

  if (sort) {
    queryString += `sort=${sort.sort}&order=${sort.order}&`;
  }

  if (user) queryString += `user=${user}&`;

  // ✅ Ici : accéder aux filtres spécifiques
  if (filters.minPrice) queryString += `minPrice=${filters.minPrice}&`;
  if (filters.maxPrice) queryString += `maxPrice=${filters.maxPrice}&`;
  if (filters.isLiquid !== undefined) queryString += `isLiquid=${filters.isLiquid}&`;
  if (filters.isExclusive !== undefined) queryString += `isExclusive=${filters.isExclusive}&`;
  try {
    const res = await axiosi.get(`/products?${queryString}`);
    const totalResults = res.headers["x-total-count"];
    return { data: res.data, totalResults };
  } catch (error) {
    throw error.response?.data || error;
  }
};

export const fetchProductById = async (id) => {
  try {
    const res = await axiosi.get(`/products/${id}`);
    return res.data;
  } catch (error) {
    throw error.response.data;
  }
};
export const updateProductById = async (update) => {
  try {
    const res = await axiosi.patch(`/products/${update._id}`, update);
    return res.data;
  } catch (error) {
    throw error.response.data;
  }
};
export const undeleteProductById = async (id) => {
  try {
    const res = await axiosi.patch(`/products/undelete/${id}`);
    return res.data;
  } catch (error) {
    throw error.response.data;
  }
};
export const deleteProductById = async (id) => {
  try {
    const res = await axiosi.delete(`/products/${id}`);
    return res.data;
  } catch (error) {
    throw error.response.data;
  }
};
