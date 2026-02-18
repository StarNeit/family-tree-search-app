import axios from "axios";
import type { FamilyTreeResponse, Person } from "../types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000",
  headers: { Accept: "application/json" },
});

api.interceptors.response.use((r) => r, (err) => {
  const msg = err.response?.data?.message ?? err.response?.data?.errors?.identity_number?.[0] ?? err.message;
  return Promise.reject(new Error(msg));
});

const DEFAULT_TREE_DEPTH = 10;
const DEPTH_INCREMENT = 10;

export async function getFamilyTree(
  identityNumber: string,
  depth: number = DEFAULT_TREE_DEPTH
): Promise<FamilyTreeResponse> {
  const params: { identity_number: string; depth?: number } = { identity_number: identityNumber };
  if (depth > 0) params.depth = depth;
  const { data } = await api.get("/family-tree/", { params });
  const raw = data.data !== undefined ? data.data : data;
  const { tree, has_more_descendants } = raw as FamilyTreeResponse;
  return { tree, has_more_descendants: !!has_more_descendants };
}

export { DEFAULT_TREE_DEPTH, DEPTH_INCREMENT };

export async function getRootAscendant(identityNumber: string): Promise<Person> {
  const { data } = await api.get("/root-ascendant/", { params: { identity_number: identityNumber } });
  return (data.data !== undefined ? data.data : data) as Person;
}
