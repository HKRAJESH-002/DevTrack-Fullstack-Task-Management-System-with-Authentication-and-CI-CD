import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  // ==========================
  // CHECK SESSION
  // ==========================
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // ==========================
  // FETCH USER TASKS
  // ==========================
  const fetchTasks = async () => {
    if (!user) return;

    try {
      const res = await fetch(
        `http://localhost:5000/api/tasks/${user.id}`
      );
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    if (user) fetchTasks();
  }, [user]);

  // ==========================
  // AUTH FUNCTIONS
  // ==========================
  const handleSignup = async () => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) alert(error.message);
    else alert("Signup successful! Check your email.");
  };

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) alert(error.message);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setTasks([]);
  };

  // ==========================
  // ADD TASK (WITH USER ID)
  // ==========================
  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title,
          status: "pending",
          user_id: user.id   // 🔥 IMPORTANT
        })
      });

      setTitle("");
      fetchTasks();
    } catch (err) {
      console.error("Add error:", err);
    }
  };

  // ==========================
  // DELETE TASK
  // ==========================
  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE"
    });
    fetchTasks();
  };

  // ==========================
  // COMPLETE TASK
  // ==========================
  const completeTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "PUT"
    });
    fetchTasks();
  };

  // ==========================
  // UI: NOT LOGGED IN
  // ==========================
  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>DevTrack 🔐</h1>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleSignup}>Signup</button>
        <button onClick={handleLogin} style={{ marginLeft: "10px" }}>
          Login
        </button>
      </div>
    );
  }

  // ==========================
  // UI: LOGGED IN
  // ==========================
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>DevTrack 🚀</h1>

      <p>Logged in as: {user.email}</p>
      <button onClick={handleLogout}>Logout</button>

      <br /><br />

      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button onClick={addTask} style={{ marginLeft: "10px" }}>
        Add Task
      </button>

      <div style={{ marginTop: "20px" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              border: "1px solid white",
              margin: "10px auto",
              padding: "10px",
              width: "300px",
              borderRadius: "8px"
            }}
          >
            <h3>{task.title}</h3>
            <p>Status: {task.status}</p>

            <button onClick={() => completeTask(task.id)}>
              ✅ Complete
            </button>

            <button
              onClick={() => deleteTask(task.id)}
              style={{ marginLeft: "10px" }}
            >
              ❌ Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;