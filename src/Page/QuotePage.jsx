import QuoteGrid from "../Components/QuoteGrid";
import { useOutletContext } from "react-router";

function QuotePage() {
  const { inQuote } = useOutletContext();
  return (
    <>
      <div style={{ padding: "40px" }}>
        <h1>Quote History</h1>
        <p>Your saved bulk quotes will live here.</p>
      </div>
      <QuoteGrid />
      {inQuote.length > 0 && (
        <button className="download">Download as a .JSON file</button>
      )}
    </>
  );
}

export default QuotePage;
