import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const PROJECT_ID = process.env.FLAGSMITH_PROJECT_ID || 1;
const API_URL =
  process.env.FLAGSMITH_BASE_URL || "http://localhost:8000/api/v1";

async function createFeatureFlag(name, description, default_enabled = false) {
  try {
    const adminKey = process.env.FLAGSMITH_ADMIN_API_KEY;
    if (!adminKey) {
      console.error("Missing FLAGSMITH_ADMIN_API_KEY in environment");
      throw new Error("Missing FLAGSMITH_ADMIN_API_KEY in environment");
    }

    const url = `${API_URL.replace(/\/$/, "")}/projects/${PROJECT_ID}/features/`;
    const payload = {
      name: name,
      initial_value: null,
      default_enabled: default_enabled,
      description: description,
    };

    const response = await axios.post(url, payload, {
      headers: {
        Authorization: `Api-Key ${adminKey}`,
        "Content-Type": "application/json",
      },
      validateStatus: () => true,
    });

    console.log("Flagsmith response status:", response.status);
    console.log("Flagsmith response data:", response.data);

    if (response.status >= 200 && response.status < 300) {
      return response.data;
    }
    return { status: response.status, data: response.data };
  } catch (err) {
    if (err.response) {
      console.error(
        "Flagsmith POST /features failed",
        err.response.status,
        err.response.data,
      );
      return { status: err.response.status, data: err.response.data };
    } else {
      console.error("Flagsmith POST /features failed", err.message);
      return { error: err.message };
    }
  }
}

async function getFeatures() {
  try {
    const response = await axios.get(
      `${API_URL}/projects/${PROJECT_ID}/features/`,
      {
        headers: {
          Authorization: `Api-Key ${process.env.FLAGSMITH_ADMIN_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    return response.data;
  } catch (err) {
    if (err.response) {
      console.error(
        "Flagsmith GET /features failed",
        err.response.status,
        err.response.data,
      );
    } else {
      console.error("Flagsmith GET /features failed", err.message);
    }
    throw err;
  }
}

async function updateFlag(name, description, default_enabled, featureId) {
  const payload = {
    name: name,
    initial_value: null,
    default_enabled: default_enabled,
    description: description,
    featureId: featureId,
  };
  try {
    const response = await axios.put(
      `${API_URL}/projects/${PROJECT_ID}/features/${featureId}/`,
      payload,
      {
        headers: {
          Authorization: `Api-Key ${ADMIN_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    res.json(response.data);
  } catch (err) {
    res
      .status(err.response?.status || 500)
      .json(err.response?.data || { error: err.message });
  }
}

async function deleteFlag(featureId) {
  try {
    await axios.delete(
      `${API_URL}/projects/${PROJECT_ID}/features/${featureId}/`,
      {
        headers: {
          Authorization: `Api-Key ${ADMIN_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );
    res.status(204).send();
  } catch (err) {
    res
      .status(err.response?.status || 500)
      .json(err.response?.data || { error: err.message });
  }
}

export { createFeatureFlag, getFeatures, updateFlag, deleteFlag };
