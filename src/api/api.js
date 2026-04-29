// src/api/api.js
// Centralised Axios API calls for all backend endpoints

import axios from 'axios';

const BASE = '/api'; // proxied to http://localhost:5000 via vite.config.js

// ──────────────── Auth ────────────────
export const loginAdmin = (data) => axios.post(`${BASE}/login`, data);

// ──────────────── Donors ────────────────
export const getDonors   = ()         => axios.get(`${BASE}/donors`);
export const addDonor    = (data)     => axios.post(`${BASE}/donor`, data);
export const deleteDonor = (id)       => axios.delete(`${BASE}/donor/${id}`);

// ──────────────── Donations ────────────────
export const getDonations = ()     => axios.get(`${BASE}/donations`);
export const addDonation  = (data) => axios.post(`${BASE}/donation`, data);

// ──────────────── Blood Stock ────────────────
export const getStock = () => axios.get(`${BASE}/stock`);

// ──────────────── Hospitals ────────────────
export const getHospitals   = ()     => axios.get(`${BASE}/hospitals`);
export const addHospital    = (data) => axios.post(`${BASE}/hospital`, data);
export const deleteHospital = (id)   => axios.delete(`${BASE}/hospital/${id}`);

// ──────────────── Requests ────────────────
export const getRequests    = ()         => axios.get(`${BASE}/requests`);
export const addRequest     = (data)     => axios.post(`${BASE}/request`, data);
export const updateRequest  = (id, data) => axios.put(`${BASE}/request/${id}`, data);
