import { useOutletContext } from "react-router";
import QuoteCard from "./QuoteCard";

function QuoteGrid() {
    const {inQuote} = useOutletContext();
    return (
        <>
            {inQuote.map((item) => (
                <QuoteCard
                    key={item.id}
                    id={item.id}
                    date={item.date}
                    itemarr={item.items}
                    total={item.total}
                />
            ))}
        </>
    );
}

export default QuoteGrid;