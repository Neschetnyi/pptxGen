import { useState } from "react";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import Export from "./components/Export";

export default function App() {
  const [page, setPage] = useState("editor");

  if (page === "editor") return <Editor goPreview={() => setPage("preview")} />;
  if (page === "preview")
    return (
      <Preview
        goBack={() => setPage("editor")}
        goExport={() => setPage("export")}
      />
    );
  if (page === "export") return <Export goBack={() => setPage("preview")} />;
}
