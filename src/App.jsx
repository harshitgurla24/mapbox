// App.jsx
import { useState } from "react";
import MapComponent from "./MapComponent";
import { NavGurukulCampuses, internationalMarkers, techHubs } from "./dummyMarkers";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("demo1");

  return (
    <div className="app-container">
      <main className="app-main">
        <section className="tabs-section">
          <div className="tabs-container">
            <button
              className={`tab-button ${activeTab === "demo1" ? "active" : ""}`}
              onClick={() => setActiveTab("demo1")}
            >
              NavGurukul Campuses
            </button>
            <button
              className={`tab-button ${activeTab === "demo2" ? "active" : ""}`}
              onClick={() => setActiveTab("demo2")}
            >
              Global Locations
            </button>
            <button
              className={`tab-button ${activeTab === "demo3" ? "active" : ""}`}
              onClick={() => setActiveTab("demo3")}
            >
              Tech Hubs
            </button>
          </div>

          <div className="content-section">
            {activeTab === "demo1" && (
              <div className="demo-content">
                <h2>NavGurukul Campuses Locations</h2>
                <p className="demo-description">
                  View all our NavGurukul campuses across India.
                  Click on markers for more details.
                </p>
                <MapComponent
                  center={[78.9629, 20.5937]}
                  zoom={4.5}
                  markers={NavGurukulCampuses}
                  height="600px"
                  title="Indian Operations Network"
                  enableFullscreen={true}
                />
              </div>
            )}

            {activeTab === "demo2" && (
              <div className="demo-content">
                <h2>Global Presence</h2>
                <p className="demo-description">
                  Our international offices and operations centers around the world.
                  Zoom and pan to explore different regions.
                </p>
                <MapComponent
                  center={[20, 30]}
                  zoom={2}
                  markers={internationalMarkers}
                  height="600px"
                  title="World Wide Operations"
                  enableFullscreen={true}
                />
              </div>
            )}

            {activeTab === "demo3" && (
              <div className="demo-content">
                <h2>Indian Tech Hubs</h2>
                <p className="demo-description">
                  Major technology and innovation centers across India with development facilities
                  and research centers.
                </p>
                <MapComponent
                  center={[78.9629, 20.5937]}
                  zoom={4.5}
                  markers={techHubs}
                  height="600px"
                  title="Tech Innovation Centers"
                  enableFullscreen={true}
                />
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
