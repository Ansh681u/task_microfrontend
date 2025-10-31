import React, { Suspense } from "react";
import { createRoot } from "react-dom/client";

const ChatApp = React.lazy(() =>
  import("chat/bootstrap").then(({ mount }) => {
    const Component = () => {
      const containerRef = React.useRef(null);
      
      React.useEffect(() => {
        if (containerRef.current) {
          const unmount = mount(containerRef.current);
          return () => unmount && unmount();
        }
      }, []);
      
      return <div ref={containerRef} />;
    };
    return { default: Component };
  })
);

const EmailApp = React.lazy(() =>
  import("email/App")
    .then(m => {
      console.log("Loaded remote: email/App", m);
      if (m && m.default && m.default.name) console.log('email default name:', m.default.name);
      return m;
    })
    .catch(err => {
      console.error("Failed to load email remote:", err);
      throw err;
    })
);

const App = () => (
  <div style={{ 
    padding: 20,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
  }}>
    <h1 style={{ 
      gridColumn: '1 / -1',
      borderBottom: '1px solid #eee',
      paddingBottom: '10px',
      marginBottom: '20px'
    }}>
      Micro Frontend Dashboard
    </h1>
    <div style={{ 
      border: '1px solid #eee',
      borderRadius: '8px',
      padding: '20px'
    }}>
      <h2 style={{ marginTop: 0 }}>Chat Application</h2>
      <Suspense fallback={<div>Loading Chat...</div>}>
        <ChatApp />
      </Suspense>
    </div>
    <div style={{ 
      border: '1px solid #eee',
      borderRadius: '8px',
      padding: '20px'
    }}>
      <h2 style={{ marginTop: 0 }}>Email Application</h2>
      <Suspense fallback={<div>Loading Email...</div>}>
        <EmailApp />
      </Suspense>
    </div>
  </div>
);

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");
const root = createRoot(rootElement);
root.render(<App />);