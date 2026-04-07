const express = require("express");
const cors = require("cors");
require("dotenv").config();

const supabase = require("./supabaseClient");

const app = express();

// ==========================
// MIDDLEWARE
// ==========================
app.use(cors());
app.use(express.json());

// ==========================
// ROOT
// ==========================
app.get("/", (req, res) => {
  res.send("DevTrack API running 🚀");
});


// ==========================
// ✅ GET TASKS BY USER
// ==========================
app.get("/api/tasks/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;

    if (!user_id) {
      return res.status(400).json({ error: "user_id is required" });
    }

    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user_id)
      .order("id", { ascending: true });

    if (error) throw error;

    res.status(200).json(data);
  } catch (err) {
    console.error("GET Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// ==========================
// ✅ CREATE TASK (WITH USER)
// ==========================
app.post("/api/tasks", async (req, res) => {
  try {
    const { title, status, user_id } = req.body;

    if (!title || !user_id) {
      return res.status(400).json({
        error: "Title and user_id are required"
      });
    }

    const { data, error } = await supabase
      .from("tasks")
      .insert([
        {
          title,
          status: status || "pending",
          user_id
        }
      ])
      .select();

    if (error) throw error;

    res.status(201).json(data);
  } catch (err) {
    console.error("POST Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// ==========================
// ✅ UPDATE TASK (SAFE)
// ==========================
app.put("/api/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Task ID required" });
    }

    const { data, error } = await supabase
      .from("tasks")
      .update({ status: "completed" })
      .eq("id", id)
      .select();

    if (error) throw error;

    if (!data || data.length === 0) {
      return res.status(404).json({ error: "Task not found" });
    }

    res.status(200).json(data);
  } catch (err) {
    console.error("PUT Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// ==========================
// ✅ DELETE TASK
// ==========================
app.delete("/api/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ error: "Task ID required" });
    }

    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", id);

    if (error) throw error;

    res.status(200).json({
      message: "Task deleted successfully"
    });
  } catch (err) {
    console.error("DELETE Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});


// ==========================
// 🚀 SERVER START (TEST SAFE)
// ==========================
const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

// Export for testing
module.exports = app;