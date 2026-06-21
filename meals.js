// netlify/functions/meals.js
//
// A tiny shared backend for the meal board, using Netlify Blobs.
// GET  /api/meals -> returns the current list of meals
// POST /api/meals -> replaces the list of meals with the body provided

const { getStore } = require("@netlify/blobs");

const STORE_NAME = "meal-schedule";
const KEY = "meals";

exports.handler = async (event) => {
  const store = getStore(STORE_NAME);
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers };
  }

  if (event.httpMethod === "GET") {
    const data = await store.get(KEY, { type: "json" });
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify(data || []),
    };
  }

  if (event.httpMethod === "POST") {
    let body;
    try {
      body = JSON.parse(event.body);
    } catch {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Invalid JSON" }),
      };
    }

    if (!Array.isArray(body)) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Expected an array of meals" }),
      };
    }

    await store.setJSON(KEY, body);
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true }),
    };
  }

  return { statusCode: 405, headers, body: "Method not allowed" };
};
