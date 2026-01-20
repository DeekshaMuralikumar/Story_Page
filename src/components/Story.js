import { useState } from "react";

function Story({ currentUser, setPage }) {
  const [story, setStory] = useState("");

  const addStory = () => {
    if (!story) return alert("Enter a story first!");
    alert(`Story uploaded: ${story} (you can now save it to Firebase Firestore)`);
    setStory("");
  };

  const logout = () => {
    setPage("login");
  };

  return (
    <div className="story-container">
      {/* Top Bar */}
      <div className="top-bar">
        <div>Welcome {currentUser?.displayName || currentUser?.fname}</div>
        <div>
          <button onClick={addStory} style={{ marginRight: "10px" }}>Update</button>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      {/* Story Input */}
      <div style={{ marginTop: "20px" }}>
        <input
          placeholder="Write your story..."
          value={story}
          onChange={(e) => setStory(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />
        <button onClick={addStory} style={{ width: "100%" }}>Upload Story</button>
      </div>
    </div>
  );
}

export default Story;
