import React, { Suspense } from "react";
import Footer from "./Footer";
import ProductList from "./ProductList";

const RemoteButton = React.lazy(() => import("remoteApp/TopRatedButton"));
const RemoteHeader = React.lazy(() => import("remoteApp/Header")); // ✅ ADD THIS

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading Header...</div>}>
        <RemoteHeader />
      </Suspense>

      <h2>Host Application</h2>

      <Suspense fallback={<div>Loading Button...</div>}>
       
      </Suspense>
      <ProductList />
      <Footer />

    </div>
  );
}

export default App;
