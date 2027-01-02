function QuoteCard({ id, date, itemarr = [], total }) {
  return (
    <div className="quotebox">
      <div className="product_id"><b>UID</b> : {id}</div>
      <div className="date"><b>Date</b> : {date}</div><br></br>
      <div className="itemarr">
        {itemarr.map((prod) => (
          <div className="detail" key={prod.id}>
            {prod.name} × {prod.qty}
          </div>
        ))}
      </div>
      <div className="totalquotecost">
        Total: ₹{Number(total || 0).toLocaleString("en-IN")}
      </div>
    </div>
  );
}

export default QuoteCard;
