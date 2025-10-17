import { BrowserRouter, Route, Routes } from "react-router";
export default function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<p> Home pages</p>}></Route>
          <Route path="/posts" element={<PostPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
